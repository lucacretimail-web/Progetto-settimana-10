import { useEffect, useState } from 'react'
import { getCityWeather } from '../api/weather.js'

// useCityWeather: meteo della città della rotta, con lo stato della richiesta ('loading' | 'not-found' | 'error' | 'ok') e «Riprova»
export function useCityWeather(cityName) {
  const [status, setStatus] = useState('loading')
  const [data, setData] = useState(null)
  const [attempt, setAttempt] = useState(0)

  // Richiesta: riparte quando cambia la città o si riprova; il cleanup annulla quella vecchia (anche sotto StrictMode)
  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setStatus('loading')
      try {
        const result = await getCityWeather(cityName, controller.signal)
        setData(result)
        setStatus(result ? 'ok' : 'not-found')
      } catch (error) {
        // Una richiesta annullata non è un errore: è stata sostituita da una nuova
        if (error.name !== 'AbortError') setStatus('error')
      }
    }

    load()
    return () => controller.abort()
  }, [cityName, attempt])

  // Riprova: cambia il contatore, quindi l'effetto rifà la richiesta per la stessa città
  function retry() {
    setAttempt((count) => count + 1)
  }

  return { status, data, retry }
}
