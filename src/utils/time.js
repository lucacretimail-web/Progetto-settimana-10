// Ora e minuti in italiano; il fuso è UTC perché lo scarto della città si somma prima
const TIME_FORMAT = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })

// formatLocalTime: l'ora in una città, dall'istante in ms e dallo scarto da UTC in secondi di OpenWeather (timezone), come «03:12»
export function formatLocalTime(now, offsetSeconds) {
  return TIME_FORMAT.format(now + offsetSeconds * 1000)
}
