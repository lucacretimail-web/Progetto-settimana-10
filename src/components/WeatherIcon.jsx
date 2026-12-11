import { getSkyAndIcon } from '../data/skies.js'

// WeatherIcon: l'icona di Bootstrap Icons per il codice di OpenWeather; decorativa, la descrizione è scritta accanto
export default function WeatherIcon({ code }) {
  return <i className={`bi ${getSkyAndIcon(code).icon} weather-icon`} aria-hidden="true" />
}
