import { describe, expect, it } from 'vitest'
import { formatLocalTime } from './time.js'

// Istante fisso: 11 dicembre 2026, 19:05 UTC
const NOW = Date.UTC(2026, 11, 11, 19, 5)

// formatLocalTime: lo scarto sposta l'ora avanti, indietro e oltre la mezzanotte
describe('formatLocalTime', () => {
  it("somma lo scarto di Roma (un'ora)", () => {
    expect(formatLocalTime(NOW, 3600)).toBe('20:05')
  })

  it('passa la mezzanotte con Pechino (+8 ore)', () => {
    expect(formatLocalTime(NOW, 28_800)).toBe('03:05')
  })

  it('torna indietro con New York (−5 ore)', () => {
    expect(formatLocalTime(NOW, -18_000)).toBe('14:05')
  })
})
