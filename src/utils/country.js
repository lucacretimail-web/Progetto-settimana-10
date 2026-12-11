// Nomi dei paesi in italiano, dal formattatore del browser: IT → Italia
const COUNTRY_NAMES = new Intl.DisplayNames(['it'], { type: 'region' })

// getCountryName: dal codice ISO di OpenWeather al nome italiano del paese
export function getCountryName(countryCode) {
  return COUNTRY_NAMES.of(countryCode)
}
