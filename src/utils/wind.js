// Fattori di conversione da m/s: un'ora ha 3600 s; un nodo è un miglio nautico (1852 m) all'ora
const MS_TO_KMH = 3.6
const MS_TO_KNOTS = 3600 / 1852

// toKmh: vento in km/h, arrotondato all'intero
export function toKmh(metersPerSecond) {
  return Math.round(metersPerSecond * MS_TO_KMH)
}

// toKnots: vento in nodi, arrotondato all'intero
export function toKnots(metersPerSecond) {
  return Math.round(metersPerSecond * MS_TO_KNOTS)
}
