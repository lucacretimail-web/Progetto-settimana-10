import { useEffect, useState } from 'react'
import { getCurrentWeather } from '../api/weather.js'
import { FAVORITE_CITIES } from '../data/cities.js'

// useFavoritesWeather: meteo attuale delle città preferite, una voce per città; null finché non arriva o se la sua chiamata fallisce
export function useFavoritesWeather() {
  const [weathers, setWeathers] = useState(() => FAVORITE_CITIES.map(() => null))

  // Richieste: tutte insieme; una che fallisce non ferma le altre, e uscendo dalla home si annullano
  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      const results = await Promise.allSettled(FAVORITE_CITIES.map((city) => getCurrentWeather(city, controller.signal)))
      if (!controller.signal.aborted) setWeathers(results.map((result) => (result.status === 'fulfilled' ? result.value : null)))
    }

    load()
    return () => controller.abort()
  }, [])

  return weathers
}
