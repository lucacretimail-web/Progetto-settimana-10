import { getCountryName } from '../utils/country.js'
import { formatTemperature } from '../utils/temperature.js'
import { toKmh, toKnots } from '../utils/wind.js'
import './CurrentWeather.css'
import WeatherIcon from './WeatherIcon.jsx'

// CurrentWeather: città, condizioni, temperatura grande e i dati del momento
export default function CurrentWeather({ city, current }) {
  const { description, icon } = current.weather[0]
  const { temp, temp_min: tempMin, temp_max: tempMax, humidity } = current.main
  const { speed } = current.wind

  return (
    <section className="current-weather">
      <h1>
        {city.name} <span className="current-weather__country">{getCountryName(city.country)}</span>
      </h1>
      <p className="current-weather__condition">
        <WeatherIcon code={icon} /> {description}
      </p>
      <p className="current-weather__temperature">{formatTemperature(temp)}</p>

      <dl className="current-weather__details">
        <div>
          <dt>Minima</dt>
          <dd>{formatTemperature(tempMin)}</dd>
        </div>
        <div>
          <dt>Massima</dt>
          <dd>{formatTemperature(tempMax)}</dd>
        </div>
        <div>
          <dt>
            <i className="bi bi-droplet" aria-hidden="true" /> Umidità
          </dt>
          <dd>{humidity}%</dd>
        </div>
        <div>
          <dt>
            <i className="bi bi-wind" aria-hidden="true" /> Vento
          </dt>
          <dd>
            {toKmh(speed)} km/h ({toKnots(speed)} nodi)
          </dd>
        </div>
      </dl>
    </section>
  )
}
