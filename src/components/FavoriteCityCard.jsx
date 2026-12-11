import { Link } from 'react-router'
import { getCityPath } from '../data/cities.js'
import { getCountryName } from '../utils/country.js'
import { formatTemperature } from '../utils/temperature.js'
import { formatLocalTime } from '../utils/time.js'
import './FavoriteCityCard.css'
import WeatherIcon from './WeatherIcon.jsx'

// FavoriteCityCard: card della città preferita, tutta un link al suo dettaglio; quando il meteo arriva mostra ora locale, temperatura e condizioni
export default function FavoriteCityCard({ name, countryCode, weather, now }) {
  const condition = weather?.weather[0]

  return (
    <Link to={getCityPath(name)} className="favorite-city-card">
      <span className="favorite-city-card__head">
        <span className="favorite-city-card__name">{name}</span>
        {weather && (
          <span className="favorite-city-card__time">
            <span className="visually-hidden">ora locale </span>
            {formatLocalTime(now, weather.timezone)}
          </span>
        )}
      </span>
      <span className="favorite-city-card__country">{getCountryName(countryCode)}</span>
      {condition && (
        <span className="favorite-city-card__now">
          <span className="favorite-city-card__temperature">{formatTemperature(weather.main.temp)}</span>
          <span className="favorite-city-card__condition">
            <WeatherIcon code={condition.icon} /> {condition.description}
          </span>
        </span>
      )}
    </Link>
  )
}
