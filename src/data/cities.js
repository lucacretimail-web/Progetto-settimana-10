// Città preferite della home, nell'ordine in cui compaiono, col codice ISO del paese, le coordinate (dal geocoding di OpenWeather, 11/12/2026: l'anteprima
// chiede il meteo senza ripassare dal nome) e il sensore Safecast più vicino fra quelli in tempo reale, con la distanza misurata lo stesso giorno.
// I sensori sono volontari e sparsi, lontani e a volte fermi da anni: per questo il pannello della radioattività dice sempre distanza e data della lettura
export const FAVORITE_CITIES = [
  { name: 'Roma', countryCode: 'IT', lat: 41.89, lon: 12.48, sensor: { urn: 'geigiecast-zen:65051', km: 408 } },
  { name: 'Londra', countryCode: 'GB', lat: 51.51, lon: -0.13, sensor: { urn: 'note:dev:864475044187101', km: 2 } },
  { name: 'Mosca', countryCode: 'RU', lat: 55.75, lon: 37.62, sensor: { urn: 'note:dev:867648049089459', km: 510 } },
  { name: 'Pechino', countryCode: 'CN', lat: 39.91, lon: 116.39, sensor: { urn: 'safecast:3117804385', km: 950 } },
  { name: 'New York', countryCode: 'US', lat: 40.71, lon: -74.01, sensor: { urn: 'safecast:1003244246', km: 57 } },
]

// Città di default: quella del link «Meteo di …» nella pagina 404
export const DEFAULT_CITY = 'Roma'

// getCityPath: l'indirizzo del dettaglio di una città, col nome codificato (New York → /meteo/New%20York); la rotta che lo legge sta in App.jsx
export function getCityPath(name) {
  return `/meteo/${encodeURIComponent(name)}`
}
