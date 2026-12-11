// Margine verticale del grafico, in %: le linee non toccano il bordo sopra e sotto
const PADDING = 10

// getChartPoints: per ogni giorno la posizione (in % del grafico) della massima e della minima, su una scala comune
export function getChartPoints(days) {
  const temperatures = days.flatMap(({ min, max }) => [min, max])
  const highest = Math.max(...temperatures)
  const range = highest - Math.min(...temperatures) || 1
  const toX = (index) => (days.length === 1 ? 50 : (index / (days.length - 1)) * 100)
  const toY = (celsius) => PADDING + ((highest - celsius) / range) * (100 - 2 * PADDING)
  return days.map(({ min, max }, index) => ({ x: toX(index), maxY: toY(max), minY: toY(min) }))
}
