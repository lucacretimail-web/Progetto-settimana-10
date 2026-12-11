import { describe, expect, it } from 'vitest'
import { getChartPoints } from './chart.js'

// getChartPoints: giorni distribuiti in larghezza, scala comune a massime e minime, casi limite
describe('getChartPoints', () => {
  it('distribuisce i giorni da un bordo all’altro, con la massima più alta in cima e la minima più bassa in fondo', () => {
    const points = getChartPoints([
      { min: 0, max: 10 },
      { min: 5, max: 20 },
      { min: 2, max: 12 },
    ])
    expect(points.map(({ x }) => x)).toEqual([0, 50, 100])
    expect(points[1].maxY).toBe(10)
    expect(points[0].minY).toBe(90)
  })

  it('un giorno solo sta al centro', () => {
    expect(getChartPoints([{ min: 3, max: 8 }])[0].x).toBe(50)
  })

  it('temperature tutte uguali non dividono per zero', () => {
    const [point] = getChartPoints([{ min: 5, max: 5 }])
    expect(point.maxY).toBe(10)
    expect(point.minY).toBe(10)
  })
})
