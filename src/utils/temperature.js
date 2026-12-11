// formatTemperature: gradi arrotondati all'intero, col simbolo e il vero segno meno (14,6 → «15°», −4,2 → «−4°»); −0,3 dà −0, che nel template diventa «0»
export function formatTemperature(celsius) {
  return `${Math.round(celsius)}°`.replace('-', '−')
}

// findExtremes: fra le letture { name, temperature } la più calda e la più fredda; null con meno di due città o se fanno tutte gli stessi gradi
export function findExtremes(readings) {
  if (readings.length < 2) return null
  const warmest = readings.reduce((best, reading) => (reading.temperature > best.temperature ? reading : best))
  const coldest = readings.reduce((best, reading) => (reading.temperature < best.temperature ? reading : best))
  return warmest.temperature === coldest.temperature ? null : { warmest, coldest }
}
