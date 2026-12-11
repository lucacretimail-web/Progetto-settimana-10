import './WeatherScene.css'

// Elementi di ogni cielo, dietro al contenuto: sole, luna e stelle, nuvole, pioggia, lampi, neve, nebbia
const SCENES = {
  'clear-day': ['sun'],
  'cloudy-day': ['sun', 'clouds'],
  night: ['stars', 'moon'],
  rain: ['clouds', 'rain'],
  storm: ['clouds', 'rain', 'flash'],
  snow: ['clouds', 'snow'],
  mist: ['fog'],
}

// Quante particelle per tipo: abbastanza per leggere il tempo, poche per non coprire il testo
const PARTICLE_COUNTS = { stars: 24, rain: 40, snow: 30, clouds: 3, fog: 3 }

// Particelle: posizione e ritardo ricavati dall'indice (senza Math.random, così ogni render dà lo stesso disegno)
function particles(type) {
  return Array.from({ length: PARTICLE_COUNTS[type] }, (_, index) => (
    <span
      key={index}
      className={`weather-scene__${type}`}
      style={{ '--x': `${(index * 37) % 100}%`, '--y': `${(index * 61) % 100}%`, '--i': index }}
    />
  ))
}

// Livelli: gli elementi singoli sono uno span, quelli ripetuti un gruppo di particelle
const LAYERS = {
  sun: () => <span className="weather-scene__sun" />,
  moon: () => <span className="weather-scene__moon" />,
  flash: () => <span className="weather-scene__flash" />,
  stars: () => particles('stars'),
  clouds: () => particles('clouds'),
  rain: () => particles('rain'),
  snow: () => particles('snow'),
  fog: () => particles('fog'),
}

// WeatherScene: decorativa e nascosta agli screen reader; il tempo lo dicono già icona e descrizione
export default function WeatherScene({ sky }) {
  const layers = SCENES[sky]
  if (!layers) return null

  return (
    <div className={`weather-scene weather-scene--${sky}`} aria-hidden="true">
      {layers.map((layer) => (
        <div key={layer} className={`weather-scene__layer weather-scene__layer--${layer}`}>
          {LAYERS[layer]()}
        </div>
      ))}
    </div>
  )
}
