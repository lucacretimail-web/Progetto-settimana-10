import { describe, expect, it } from 'vitest'
import { loadRecentCities, saveRecentCity } from './recent-cities.js'

// Ricerche recenti: ordine, doppioni, limite e dati rovinati (il localStorage si svuota dopo ogni test)
describe('ricerche recenti', () => {
  it('senza ricerche è vuota', () => {
    expect(loadRecentCities()).toEqual([])
  })

  it("mette l'ultima città in cima e non la ripete", () => {
    saveRecentCity('Parigi')
    saveRecentCity('Oslo')
    saveRecentCity('parigi')
    expect(loadRecentCities()).toEqual(['parigi', 'Oslo'])
  })

  it('tiene solo le ultime 5', () => {
    ;['A', 'B', 'C', 'D', 'E', 'F'].forEach(saveRecentCity)
    expect(loadRecentCities()).toEqual(['F', 'E', 'D', 'C', 'B'])
  })

  it('con dati rovinati riparte da vuota', () => {
    localStorage.setItem('meteo-recenti', '{rotto')
    expect(loadRecentCities()).toEqual([])
  })
})
