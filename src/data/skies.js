// Condizioni di OpenWeather (le due cifre del codice icona): cielo e icona di giorno e di notte, come nel Design system
const CONDITIONS = {
  '01': { daySky: 'clear-day', nightSky: 'night', dayIcon: 'bi-sun', nightIcon: 'bi-moon-stars' },
  '02': { daySky: 'clear-day', nightSky: 'night', dayIcon: 'bi-cloud-sun', nightIcon: 'bi-cloud-moon' },
  '03': { daySky: 'cloudy-day', nightSky: 'night', dayIcon: 'bi-cloud', nightIcon: 'bi-cloud' },
  '04': { daySky: 'cloudy-day', nightSky: 'night', dayIcon: 'bi-clouds', nightIcon: 'bi-clouds' },
  '09': { daySky: 'rain', nightSky: 'rain', dayIcon: 'bi-cloud-drizzle', nightIcon: 'bi-cloud-drizzle' },
  '10': { daySky: 'rain', nightSky: 'rain', dayIcon: 'bi-cloud-rain', nightIcon: 'bi-cloud-rain' },
  '11': { daySky: 'storm', nightSky: 'storm', dayIcon: 'bi-cloud-lightning-rain', nightIcon: 'bi-cloud-lightning-rain' },
  '13': { daySky: 'snow', nightSky: 'snow', dayIcon: 'bi-cloud-snow', nightIcon: 'bi-cloud-snow' },
  '50': { daySky: 'mist', nightSky: 'mist', dayIcon: 'bi-cloud-fog2', nightIcon: 'bi-cloud-fog2' },
}

// Cielo neutro: home, 404, caricamento, errori, e il ripiego per un codice che la tabella non conosce
export const BASE_SKY = 'base'
const FALLBACK = { sky: BASE_SKY, icon: 'bi-cloud' }

// getSkyAndIcon: dal codice icona (es. "10d") al cielo della pagina e all'icona di Bootstrap Icons
export function getSkyAndIcon(iconCode) {
  const condition = CONDITIONS[iconCode?.slice(0, 2)]
  if (!condition) return FALLBACK
  return iconCode.endsWith('n')
    ? { sky: condition.nightSky, icon: condition.nightIcon }
    : { sky: condition.daySky, icon: condition.dayIcon }
}
