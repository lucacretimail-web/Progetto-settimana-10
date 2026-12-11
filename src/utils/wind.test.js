import { describe, expect, it } from 'vitest'
import { toKmh, toKnots } from './wind.js'

// Conversione del vento: valori noti, zero, arrotondamento
describe('vento', () => {
  it('5 m/s sono 18 km/h e 10 nodi', () => {
    expect(toKmh(5)).toBe(18)
    expect(toKnots(5)).toBe(10)
  })

  it('0 m/s restano 0', () => {
    expect(toKmh(0)).toBe(0)
    expect(toKnots(0)).toBe(0)
  })

  it("arrotonda all'intero", () => {
    expect(toKmh(3.1)).toBe(11) // 11,16
    expect(toKnots(3.1)).toBe(6) // 6,03
  })
})
