// Giorni mostrati nelle previsioni e ora di riferimento per icona e descrizione del giorno
const MAX_DAYS = 5
const MIDDAY_HOUR = 12

// Data e ora locali della città: il tempo UTC spostato del suo fuso, letto in UTC
function toCityTime(unixSeconds, timezone) {
  const date = new Date((unixSeconds + timezone) * 1000)
  return { day: date.toISOString().slice(0, 10), hour: date.getUTCHours() }
}

// groupForecastByDay: le voci ogni 3 ore diventano un riepilogo per giorno (minima, massima, icona più vicina a mezzogiorno), oggi escluso
export function groupForecastByDay(list, timezone, now) {
  const today = toCityTime(Math.floor(now / 1000), timezone).day
  const days = new Map()

  for (const entry of list) {
    const { day, hour } = toCityTime(entry.dt, timezone)
    if (day === today) continue

    const summary = days.get(day) ?? { date: day, min: Infinity, max: -Infinity, middayDistance: Infinity }
    summary.min = Math.min(summary.min, entry.main.temp_min)
    summary.max = Math.max(summary.max, entry.main.temp_max)

    // Icona e descrizione: quelle della voce più vicina a mezzogiorno
    const middayDistance = Math.abs(hour - MIDDAY_HOUR)
    if (middayDistance < summary.middayDistance) {
      summary.middayDistance = middayDistance
      summary.icon = entry.weather[0].icon
      summary.description = entry.weather[0].description
    }
    days.set(day, summary)
  }

  return [...days.values()]
    .slice(0, MAX_DAYS)
    .map(({ date, min, max, icon, description }) => ({ date, min, max, icon, description }))
}
