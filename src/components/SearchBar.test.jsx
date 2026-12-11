import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadRecentCities } from '../utils/recent-cities.js'
import SearchBar from './SearchBar.jsx'

// Indirizzo corrente, per vedere se la ricerca ha cambiato pagina
function CurrentPath() {
  return <p data-testid="path">{useLocation().pathname}</p>
}

// Indirizzo esatto: toHaveTextContent('/') passerebbe anche su /meteo/…, perché cerca una sottostringa
function currentPath() {
  return screen.getByTestId('path').textContent
}

// SearchBar dentro un router, sulla pagina iniziale; restituisce l'utente simulato di user-event
function renderSearchBar() {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/']}>
      <SearchBar />
      <Routes>
        <Route path="*" element={<CurrentPath />} />
      </Routes>
    </MemoryRouter>,
  )
  return user
}

// Risposta del geocoding simulata: fetch restituisce questo JSON
function mockGeocoding(places) {
  return vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => places })
}

// Scrive nel campo e invia con Invio
async function searchFor(user, text) {
  await user.type(screen.getByRole('searchbox', { name: 'Cerca una città' }), `${text}{Enter}`)
}

// Pulizia: fetch torna quello vero fra un test e l'altro
afterEach(() => {
  vi.restoreAllMocks()
})

// SearchBar: campo vuoto, città inesistente, errore di rete, città trovata
describe('SearchBar', () => {
  it('con il campo vuoto o di soli spazi non fa niente', async () => {
    const fetchMock = mockGeocoding([])
    const user = renderSearchBar()
    await user.click(screen.getByRole('button', { name: 'Cerca' }))
    await searchFor(user, '   ')
    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(currentPath()).toBe('/')
  })

  it('se la città non esiste avvisa e resta sulla pagina', async () => {
    mockGeocoding([])
    const user = renderSearchBar()
    await searchFor(user, 'xqzwv')
    expect(await screen.findByRole('alert')).toHaveTextContent('Nessuna città si chiama «xqzwv». Controlla il nome.')
    expect(currentPath()).toBe('/')
  })

  it('se il servizio non risponde avvisa e resta sulla pagina', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))
    const user = renderSearchBar()
    await searchFor(user, 'Roma')
    expect(await screen.findByRole('alert')).toHaveTextContent('Il servizio meteo non risponde. Riprova tra poco.')
    expect(currentPath()).toBe('/')
  })

  it('se la città esiste apre il suo dettaglio col nome italiano, svuota il campo e la ricorda', async () => {
    mockGeocoding([{ name: 'Beijing', local_names: { it: 'Pechino' }, lat: 39.9, lon: 116.4, country: 'CN' }])
    const user = renderSearchBar()
    await searchFor(user, 'pechino')
    expect(await screen.findByText('/meteo/Pechino')).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: 'Cerca una città' })).toHaveValue('')
    expect(loadRecentCities()).toEqual(['Pechino'])
  })
})
