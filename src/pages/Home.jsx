import { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router'
import FavoriteCityCard from '../components/FavoriteCityCard.jsx'
import WeatherHero from '../components/WeatherHero.jsx'
import { APP_CLAIM, APP_NAME } from '../data/app.js'
import { FAVORITE_CITIES, getCityPath } from '../data/cities.js'
import { useFavoritesWeather } from '../hooks/use-favorites-weather.js'
import { loadRecentCities } from '../utils/recent-cities.js'
import { findExtremes, formatTemperature } from '../utils/temperature.js'
import './Home.css'

// Data di oggi in italiano, come «venerdì 11 dicembre»
const DATE_FORMAT = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })

// Home: anteprima, data di oggi con la città più calda e la più fredda, città preferite col meteo di adesso e ricerche recenti; il titolo è il claim, col nome dell'app davanti per gli screen reader
export default function Home() {
  const weathers = useFavoritesWeather()
  // L'ora si legge una volta, quando la home si apre: serve alla data e alle ore locali delle card
  const [now] = useState(() => Date.now())
  // Ricerche recenti: lette all'apertura della home; si aggiungono cercando, e la ricerca porta comunque su un'altra pagina
  const [recentCities] = useState(loadRecentCities)
  const extremes = findExtremes(
    FAVORITE_CITIES.flatMap(({ name }, index) => (weathers[index] ? [{ name, temperature: weathers[index].main.temp }] : [])),
  )

  return (
    <>
      <h1 className="home__claim">
        <span className="visually-hidden">{APP_NAME}:</span> {APP_CLAIM}
      </h1>
      <WeatherHero weathers={weathers} />

      <div className="home__today">
        <p className="home__date">{DATE_FORMAT.format(now)}</p>
        {extremes && (
          <ul className="home__extremes list-unstyled">
            <li>
              <i className="bi bi-thermometer-sun" aria-hidden="true" /> Più calda adesso: {extremes.warmest.name},{' '}
              {formatTemperature(extremes.warmest.temperature)}
            </li>
            <li>
              <i className="bi bi-thermometer-snow" aria-hidden="true" /> Più fredda adesso: {extremes.coldest.name},{' '}
              {formatTemperature(extremes.coldest.temperature)}
            </li>
          </ul>
        )}
      </div>

      <section aria-labelledby="favorites-title">
        <h2 id="favorites-title">Città preferite</h2>
        <Row as="ul" xs={1} sm={2} lg={3} xl={5} className="g-4 list-unstyled">
          {FAVORITE_CITIES.map(({ name, countryCode }, index) => (
            <Col as="li" key={name}>
              <FavoriteCityCard name={name} countryCode={countryCode} weather={weathers[index]} now={now} />
            </Col>
          ))}
        </Row>
      </section>

      {recentCities.length > 0 && (
        <section aria-labelledby="recent-title" className="home__recent">
          <h2 id="recent-title">Ricerche recenti</h2>
          <ul className="home__recent-list list-unstyled">
            {recentCities.map((name) => (
              <li key={name}>
                <Link to={getCityPath(name)} className="neu-button">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
