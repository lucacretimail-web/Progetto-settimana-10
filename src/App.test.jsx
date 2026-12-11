import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

// Risposte di OpenWeather ridotte ai campi usati: Londra, pioggia leggera (in un fuso a +1 ora), un giorno di previsioni domani a mezzogiorno UTC e l'aria discreta
const LONDON = [{ name: 'London', local_names: { it: 'Londra' }, lat: 51.5, lon: -0.13, country: 'GB' }]
const CURRENT = {
  weather: [{ description: 'pioggia leggera', icon: '10d' }],
  main: { temp: 14.2, temp_min: 9.4, temp_max: 15.1, humidity: 82 },
  wind: { speed: 5 },
  timezone: 3600,
}
const TOMORROW_NOON = new Date(Date.now() + 86_400_000).setUTCHours(12, 0, 0, 0) / 1000
const FORECAST = {
  list: [{ dt: TOMORROW_NOON, main: { temp_min: 8, temp_max: 15 }, weather: [{ icon: '04d', description: 'nubi sparse' }] }],
  city: { timezone: 0 },
}
const AIR = { list: [{ main: { aqi: 2 }, components: { pm2_5: 2.95, pm10: 7.28, o3: 81.55 } }] }
// Open-Meteo: UV di adesso 1,2, massimo di oggi 2,6 (che arrotondato è moderato), radiazione 180 W/m²
const SOLAR = { current: { uv_index: 1.2, shortwave_radiation: 180 }, daily: { uv_index_max: [2.6] } }
// Safecast: il sensore di Londra (tubo LND 712, 108 cpm per µSv/h) con 27 colpi al minuto, cioè 0,25 µSv/h
const RADIATION = { current_values: { when_captured: '2025-06-11T11:37:00Z', lnd_712u: 27 } }

// API simulata: i luoghi trovati, la rete e le chiamate di aria e raggi UV, che ogni test può cambiare
let api

// Avvio dell'app su un indirizzo, senza browser; restituisce l'utente simulato di user-event
function renderAt(path) {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  return user
}

// Preparazione e pulizia: ogni test parte con Londra raggiungibile e un fetch che risponde per indirizzo (con isOffline fallisce come senza rete), e ritrova il fetch vero alla fine
beforeEach(() => {
  api = { places: LONDON, isOffline: false, isAirDown: false, isSolarDown: false }
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
    if (api.isOffline) throw new TypeError('Failed to fetch')
    const { pathname } = new URL(url, 'http://localhost')
    if (api.isAirDown && pathname === '/data/2.5/air_pollution') return { ok: false, status: 500 }
    if (api.isSolarDown && pathname === '/v1/forecast') return { ok: false, status: 500 }
    if (pathname.startsWith('/safecast/device/')) return { ok: true, json: async () => RADIATION }
    const bodies = {
      '/geo/1.0/direct': api.places,
      '/data/2.5/weather': CURRENT,
      '/data/2.5/forecast': FORECAST,
      '/data/2.5/air_pollution': AIR,
      '/v1/forecast': SOLAR,
    }
    return { ok: true, json: async () => bodies[pathname] }
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

// Rotte: home, 404 con le due uscite, header
describe('App, rotte', () => {
  it('/ mostra la home', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: 'StazioneMeteo76: La stazione meteo delle anomalie' })).toBeInTheDocument()
  })

  it("l'anteprima mostra la prima città preferita col suo meteo e il suo cielo", async () => {
    renderAt('/')
    const hero = screen.getByRole('region', { name: 'Il meteo adesso nelle città preferite' })
    const active = hero.querySelector('.carousel-item.active .weather-hero__slide')
    expect(active).toHaveAttribute('href', '/meteo/Roma')
    expect(await within(active).findByText('14°')).toBeInTheDocument()
    expect(active).toHaveTextContent('pioggia leggera')
    expect(active).toHaveAttribute('data-sky', 'rain')
  })

  it("i pallini dell'anteprima scelgono la città", async () => {
    const user = renderAt('/')
    const hero = screen.getByRole('region', { name: 'Il meteo adesso nelle città preferite' })
    expect(within(hero).getByRole('button', { name: 'Mostra Roma', current: true })).toBeInTheDocument()
    await user.click(within(hero).getByRole('button', { name: 'Mostra Pechino' }))
    expect(await within(hero).findByRole('button', { name: 'Mostra Pechino', current: true })).toBeInTheDocument()
  })

  it('la home mostra le 5 città preferite, ognuna col link al suo dettaglio', () => {
    renderAt('/')
    const cards = within(screen.getByRole('region', { name: 'Città preferite' })).getAllByRole('link')
    expect(cards.map((card) => card.getAttribute('href'))).toEqual([
      '/meteo/Roma',
      '/meteo/Londra',
      '/meteo/Mosca',
      '/meteo/Pechino',
      '/meteo/New%20York',
    ])
    expect(cards[1]).toHaveTextContent('Londra')
    expect(cards[1]).toHaveTextContent('Regno Unito')
  })

  it('le card mostrano ora locale, temperatura e condizioni appena arriva il meteo', async () => {
    vi.spyOn(Date, 'now').mockReturnValue(Date.UTC(2026, 11, 11, 19, 5))
    renderAt('/')
    const rome = within(screen.getByRole('region', { name: 'Città preferite' })).getByRole('link', { name: /Roma/ })
    expect(await within(rome).findByText('14°')).toBeInTheDocument()
    expect(rome).toHaveTextContent('ora locale 20:05')
    expect(rome).toHaveTextContent('pioggia leggera')
  })

  it("senza ricerche la sezione delle ricerche recenti non c'è", () => {
    renderAt('/')
    expect(screen.queryByRole('region', { name: 'Ricerche recenti' })).not.toBeInTheDocument()
  })

  it('le ricerche recenti portano al dettaglio', () => {
    localStorage.setItem('meteo-recenti', JSON.stringify(['Parigi', 'Buenos Aires']))
    renderAt('/')
    const recent = within(screen.getByRole('region', { name: 'Ricerche recenti' })).getAllByRole('link')
    expect(recent.map((link) => link.getAttribute('href'))).toEqual(['/meteo/Parigi', '/meteo/Buenos%20Aires'])
  })

  it('il click su una città preferita apre il suo dettaglio', async () => {
    const user = renderAt('/')
    const favorites = screen.getByRole('region', { name: 'Città preferite' })
    await user.click(within(favorites).getByRole('link', { name: /Londra/ }))
    expect(await screen.findByRole('heading', { level: 1, name: /Londra/ })).toBeInTheDocument()
  })

  it.each(['/qualcosa', '/meteo'])('%s mostra la 404 con i link alla home e alla città di default', (path) => {
    renderAt(path)
    expect(screen.getByRole('heading', { level: 1, name: 'Questa pagina non esiste' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Torna alla home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Meteo di Roma' })).toHaveAttribute('href', '/meteo/Roma')
  })

  it("l'header porta alla home da ogni pagina", () => {
    renderAt('/qualcosa')
    expect(screen.getByRole('link', { name: 'StazioneMeteo76' })).toHaveAttribute('href', '/')
  })
})

// Dettaglio: meteo, cielo della pagina, città inesistente, errore e «Riprova»
describe('App, dettaglio della città', () => {
  it('mostra caricamento, poi meteo attuale e previsioni', async () => {
    renderAt('/meteo/Londra')
    expect(screen.getByRole('status')).toHaveTextContent('Carico il meteo di Londra…')

    expect(await screen.findByRole('heading', { level: 1, name: 'Londra Regno Unito' })).toBeInTheDocument()
    expect(screen.getByText('pioggia leggera')).toBeInTheDocument()
    expect(screen.getByText('14°')).toBeInTheDocument()
    expect(screen.getByText('18 km/h (10 nodi)')).toBeInTheDocument()

    const days = within(screen.getByRole('region', { name: 'Prossimi giorni' })).getAllByRole('listitem')
    expect(days).toHaveLength(1)
    expect(days[0]).toHaveTextContent('nubi sparse')
  })

  // Il cielo lo imposta un effetto dopo il render, su un attributo e non su un testo: findBy* non lo vede, e leggerlo subito falliva 3 volte su 15, quindi si aspetta con waitFor
  it('mette il cielo della città sulla pagina, e quello neutro uscendo', async () => {
    const user = renderAt('/meteo/Londra')
    await waitFor(() => expect(document.querySelector('.app')).toHaveAttribute('data-sky', 'rain'))
    expect(document.querySelectorAll('.weather-scene--rain .weather-scene__rain')).toHaveLength(40)

    await user.click(screen.getByRole('link', { name: 'StazioneMeteo76' }))
    await waitFor(() => expect(document.querySelector('.app')).toHaveAttribute('data-sky', 'base'))
  })

  it("mostra la qualità dell'aria con la manopola nel tono del livello, il livello e gli inquinanti", async () => {
    renderAt('/meteo/Londra')
    const air = await screen.findByRole('region', { name: 'Qualità dell’aria' })
    expect(within(air).getByRole('img', { name: 'Indice 2 su 5: discreta' })).toHaveClass('air-quality__dial--good')
    expect(air).toHaveTextContent('Discreta')
    expect(air).toHaveTextContent('PM2.53 µg/m³')
    expect(air.querySelectorAll('.air-quality__dot--lit')).toHaveLength(3 * 14)
  })

  it("se la chiamata dell'aria fallisce il dettaglio si mostra lo stesso, senza manopola", async () => {
    api.isAirDown = true
    renderAt('/meteo/Londra')
    expect(await screen.findByRole('heading', { level: 1, name: /Londra/ })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Qualità dell’aria' })).not.toBeInTheDocument()
  })

  it('mostra raggi UV e radiazione solare, col livello e il colore del massimo di oggi', async () => {
    renderAt('/meteo/Londra')
    const solar = await screen.findByRole('region', { name: 'Raggi UV e radiazione solare' })
    expect(within(solar).getByRole('img', { name: 'Indice UV massimo di oggi 2,6: moderato' })).toHaveClass('solar-radiation--moderate')
    expect(solar).toHaveTextContent('Moderato')
    expect(solar).toHaveTextContent('Radiazione solare180 W/m²')
  })

  it('se la chiamata dei raggi UV fallisce il dettaglio si mostra lo stesso, senza il loro pannello', async () => {
    api.isSolarDown = true
    renderAt('/meteo/Londra')
    expect(await screen.findByRole('region', { name: 'Qualità dell’aria' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Raggi UV e radiazione solare' })).not.toBeInTheDocument()
  })

  it('per una città preferita mostra la radioattività del suo sensore, con distanza e data', async () => {
    renderAt('/meteo/Londra')
    const radiation = await screen.findByRole('region', { name: 'Radioattività' })
    expect(within(radiation).getByRole('img', { name: 'Dose 0,25 µSv/h: normale' })).toBeInTheDocument()
    expect(radiation).toHaveTextContent('Sensore volontario Safecast a 2 km; ultima lettura: 11 giugno 2025')
    expect(fetch).toHaveBeenCalledWith('/safecast/device/note:dev:864475044187101', expect.anything())
  })

  it('per una città che non è fra le preferite non chiede la radioattività', async () => {
    api.places = [{ name: 'Paris', local_names: { it: 'Parigi' }, lat: 48.86, lon: 2.35, country: 'FR' }]
    renderAt('/meteo/Parigi')
    expect(await screen.findByRole('region', { name: 'Raggi UV e radiazione solare' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Radioattività' })).not.toBeInTheDocument()
  })

  it('con una città che non esiste lo dice e offre la home', async () => {
    api.places = []
    renderAt('/meteo/xqzwv')
    expect(await screen.findByRole('heading', { level: 1, name: 'Nessuna città si chiama «xqzwv»' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Torna alla home' })).toHaveAttribute('href', '/')
  })

  it('senza rete mostra l’errore, e «Riprova» rifà la richiesta', async () => {
    api.isOffline = true
    const user = renderAt('/meteo/Londra')
    expect(await screen.findByRole('heading', { level: 1, name: 'Il servizio meteo non risponde' })).toBeInTheDocument()

    api.isOffline = false
    await user.click(screen.getByRole('button', { name: 'Riprova' }))
    expect(await screen.findByRole('heading', { level: 1, name: /Londra/ })).toBeInTheDocument()
  })
})
