import { Carousel } from 'react-bootstrap'
import { Link } from 'react-router'
import { FAVORITE_CITIES, getCityPath } from '../data/cities.js'
import { BASE_SKY, getSkyAndIcon } from '../data/skies.js'
import { getCountryName } from '../utils/country.js'
import { formatTemperature } from '../utils/temperature.js'
import WeatherIcon from './WeatherIcon.jsx'
import './WeatherHero.css'
import WeatherScene from './WeatherScene.jsx'

// Tempo di ogni città nell'anteprima (Luca, 11/12/2026: 6 s erano troppi)
const SLIDE_MS = 3000

// Nomi dei pallini per gli screen reader, uno per città
const DOT_LABELS = FAVORITE_CITIES.map(({ name }) => `Mostra ${name}`)

// WeatherHero: Carousel di react-bootstrap in dissolvenza con le città preferite e il loro meteo di adesso (caricato dalla home, che lo usa anche nelle card), ognuna col suo cielo e i suoi elementi; gira sempre, anche col puntatore sopra (pause={false}: l'anteprima è grande e il mouse ci resta spesso sopra, fermandola), i pallini scelgono la città, ogni città porta al suo dettaglio
export default function WeatherHero({ weathers }) {
  return (
    <section className="weather-hero" aria-label="Il meteo adesso nelle città preferite">
      <Carousel fade interval={SLIDE_MS} pause={false} controls={false} indicatorLabels={DOT_LABELS}>
        {FAVORITE_CITIES.map(({ name, countryCode }, index) => {
          const condition = weathers[index]?.weather[0]
          const sky = condition ? getSkyAndIcon(condition.icon).sky : BASE_SKY

          return (
            <Carousel.Item key={name}>
              <Link to={getCityPath(name)} className="weather-hero__slide" data-sky={sky}>
                <WeatherScene sky={sky} />
                <span className="weather-hero__place">
                  <span className="weather-hero__city">{name}</span>
                  <span className="weather-hero__country">{getCountryName(countryCode)}</span>
                </span>
                {condition && (
                  <span className="weather-hero__now">
                    <span className="weather-hero__temperature">{formatTemperature(weathers[index].main.temp)}</span>
                    <span className="weather-hero__condition">
                      <WeatherIcon code={condition.icon} /> {condition.description}
                    </span>
                  </span>
                )}
              </Link>
            </Carousel.Item>
          )
        })}
      </Carousel>
    </section>
  )
}
