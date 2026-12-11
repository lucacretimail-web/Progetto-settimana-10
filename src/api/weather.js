import { FAVORITE_CITIES } from '../data/cities.js'
import { GEIGER_TUBES } from '../data/radiation.js'
import { groupForecastByDay } from '../utils/forecast.js'

// OpenWeather: indirizzo e chiave dal .env
const API_URL = 'https://api.openweathermap.org'
const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY

// Open-Meteo: raggi UV e radiazione solare, che OpenWeather nel piano gratuito non dà; gratuito e senza chiave
const SOLAR_URL = 'https://api.open-meteo.com/v1/forecast'

// Safecast: i sensori di radioattività; passa dal proxy di Vite (vite.config.js), perché Safecast non accetta chiamate dal browser di altri siti
const RADIATION_URL = '/safecast/device'

// getJson: chiede il JSON di un indirizzo; il segnale di chi chiama annulla la richiesta, e una risposta d'errore diventa un'eccezione col nome del servizio
async function getJson(url, service, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`${service}: HTTP ${response.status}`)
  return response.json()
}

// fetchJson: chiamata a OpenWeather, con unità metriche e testi in italiano
function fetchJson(path, params, signal) {
  const query = new URLSearchParams({ ...params, appid: API_KEY, units: 'metric', lang: 'it' })
  return getJson(`${API_URL}${path}?${query}`, 'OpenWeather', signal)
}

// findCity: da nome a coordinate, col nome italiano se OpenWeather lo ha; null se la città non esiste
export async function findCity(query, signal) {
  const [place] = await fetchJson('/geo/1.0/direct', { q: query, limit: 1 }, signal)
  if (!place) return null
  const { name, local_names: localNames, lat, lon, country } = place
  return { name: localNames?.it ?? name, lat, lon, country }
}

// getCurrentWeather: meteo attuale in un punto; le città preferite lo chiedono direttamente, con le loro coordinate
export function getCurrentWeather({ lat, lon }, signal) {
  return fetchJson('/data/2.5/weather', { lat, lon }, signal)
}

// getSolarRadiation: indice UV e radiazione solare di adesso, e indice UV massimo di oggi, nel fuso della città
async function getSolarRadiation({ lat, lon }, signal) {
  const query = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'uv_index,shortwave_radiation',
    daily: 'uv_index_max',
    timezone: 'auto',
    forecast_days: 1,
  })
  const { current, daily } = await getJson(`${SOLAR_URL}?${query}`, 'Open-Meteo', signal)
  return { uv: current.uv_index, uvMax: daily.uv_index_max[0], radiation: current.shortwave_radiation }
}

// getRadiation: l'ultima lettura del sensore Safecast di una città preferita; i cpm del primo tubo che il sensore ha, convertiti in µSv/h
async function getRadiation({ urn, km }, signal) {
  const { current_values: values } = await getJson(`${RADIATION_URL}/${urn}`, 'Safecast', signal)
  const tube = GEIGER_TUBES.find(({ key }) => key in values)
  const cpm = values[tube.key]
  return { cpm, dose: cpm / tube.cpmPerMicrosievert, capturedAt: values.when_captured, km }
}

// getCityWeather: coordinate, poi meteo attuale, previsioni, qualità dell'aria, raggi UV e (per le città preferite) radioattività insieme; null se la città non esiste.
// Aria, raggi UV e radioattività sono un di più: se una chiamata fallisce resta null e il dettaglio si mostra lo stesso
export async function getCityWeather(cityName, signal) {
  const city = await findCity(cityName, signal)
  if (!city) return null
  const sensor = FAVORITE_CITIES.find(({ name }) => name === city.name)?.sensor
  const [current, forecast, air, solar, radiation] = await Promise.all([
    getCurrentWeather(city, signal),
    fetchJson('/data/2.5/forecast', { lat: city.lat, lon: city.lon }, signal),
    fetchJson('/data/2.5/air_pollution', { lat: city.lat, lon: city.lon }, signal).catch(() => null),
    getSolarRadiation(city, signal).catch(() => null),
    sensor ? getRadiation(sensor, signal).catch(() => null) : null,
  ])
  return {
    city,
    current,
    days: groupForecastByDay(forecast.list, forecast.city.timezone, Date.now()),
    air: air?.list[0] ?? null,
    solar,
    radiation,
  }
}
