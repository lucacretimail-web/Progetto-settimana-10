import { describe, expect, it } from 'vitest'
import { findExtremes, formatTemperature } from './temperature.js'

// formatTemperature: arrotondamento, segno meno tipografico, niente «−0°»
describe('formatTemperature', () => {
  it("arrotonda all'intero e aggiunge il simbolo dei gradi", () => {
    expect(formatTemperature(14.6)).toBe('15°')
  })

  it('usa il segno meno, non il trattino', () => {
    expect(formatTemperature(-4.2)).toBe('−4°')
  })

  it('poco sotto lo zero scrive 0°, senza segno', () => {
    expect(formatTemperature(-0.3)).toBe('0°')
  })
})

// findExtremes: la più calda e la più fredda, e quando non ha senso dirlo
describe('findExtremes', () => {
  it('trova la città più calda e la più fredda', () => {
    const readings = [
      { name: 'Roma', temperature: 12.4 },
      { name: 'Mosca', temperature: -4.1 },
      { name: 'New York', temperature: 3 },
    ]
    expect(findExtremes(readings)).toEqual({ warmest: readings[0], coldest: readings[1] })
  })

  it('con una sola città o tutte agli stessi gradi non dice niente', () => {
    expect(findExtremes([{ name: 'Roma', temperature: 12 }])).toBeNull()
    expect(findExtremes([{ name: 'Roma', temperature: 5 }, { name: 'Oslo', temperature: 5 }])).toBeNull()
  })
})
