import { formatTemperature } from '../utils/temperature.js'
import './ForecastList.css'
import WeatherIcon from './WeatherIcon.jsx'

// Giorno della settimana in italiano; la data «AAAA-MM-GG» è già quella locale della città, quindi si legge in UTC
const WEEKDAY_FORMAT = new Intl.DateTimeFormat('it-IT', { weekday: 'long', timeZone: 'UTC' })

// ForecastList: un elemento per giorno con giorno, icona, minima e massima; la descrizione la leggono gli screen reader
export default function ForecastList({ days }) {
  return (
    <section aria-labelledby="forecast-title">
      <h2 id="forecast-title">Prossimi giorni</h2>
      <ul className="forecast-list list-unstyled">
        {days.map(({ date, min, max, icon, description }) => (
          <li key={date} className="forecast-list__day">
            <span className="forecast-list__weekday">{WEEKDAY_FORMAT.format(new Date(date))}</span>
            <WeatherIcon code={icon} />
            <span className="visually-hidden">{description}</span>
            <span className="forecast-list__min">
              <span className="visually-hidden">minima </span>
              {formatTemperature(min)}
            </span>
            <span className="forecast-list__max">
              <span className="visually-hidden">massima </span>
              {formatTemperature(max)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
