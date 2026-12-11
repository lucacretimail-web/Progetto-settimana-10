import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import AirQuality from '../components/AirQuality.jsx'
import CurrentWeather from '../components/CurrentWeather.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import ForecastChart from '../components/ForecastChart.jsx'
import ForecastList from '../components/ForecastList.jsx'
import Loading from '../components/Loading.jsx'
import Radioactivity from '../components/Radioactivity.jsx'
import SolarRadiation from '../components/SolarRadiation.jsx'
import WeatherScene from '../components/WeatherScene.jsx'
import { BASE_SKY, getSkyAndIcon } from '../data/skies.js'
import { useCityWeather } from '../hooks/use-city-weather.js'

// CityDetail: meteo della città della rotta, con caricamento, città inesistente ed errore con «Riprova»
export default function CityDetail({ onSkyChange }) {
  const { cityName } = useParams()
  const { status, data, retry } = useCityWeather(cityName)
  const sky = status === 'ok' ? getSkyAndIcon(data.current.weather[0].icon).sky : BASE_SKY

  // Cielo della pagina: quello della città quando il meteo c'è; uscendo dal dettaglio torna neutro
  useEffect(() => {
    onSkyChange(sky)
    return () => onSkyChange(BASE_SKY)
  }, [sky, onSkyChange])

  if (status === 'loading') return <Loading>Carico il meteo di {cityName}…</Loading>

  if (status === 'not-found') {
    return (
      <section>
        <h1>
          <ErrorMessage>Nessuna città si chiama «{cityName}»</ErrorMessage>
        </h1>
        <p>Controlla il nome o cercane un’altra.</p>
        <Link to="/">Torna alla home</Link>
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section>
        <h1>
          <ErrorMessage>Il servizio meteo non risponde</ErrorMessage>
        </h1>
        <p>Controlla la connessione e riprova.</p>
        <button type="button" className="neu-button" onClick={retry}>
          <i className="bi bi-arrow-clockwise" aria-hidden="true" /> Riprova
        </button>
      </section>
    )
  }

  return (
    <>
      <WeatherScene sky={sky} />
      <CurrentWeather city={data.city} current={data.current} />
      {data.air && <AirQuality air={data.air} />}
      {data.solar && <SolarRadiation solar={data.solar} />}
      {data.radiation && <Radioactivity radiation={data.radiation} />}
      <ForecastList days={data.days} />
      {data.days.length > 0 && <ForecastChart days={data.days} />}
    </>
  )
}
