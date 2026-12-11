import { describe, expect, it } from 'vitest'
import { groupForecastByDay } from './forecast.js'

// Fuso di Pechino (UTC+8) e un «adesso» fisso: le 10 UTC dell'11/12/2026, cioè le 18 a Pechino
const BEIJING = 8 * 3600
const NOW = Date.parse('2026-12-11T10:00:00Z')

// Voce delle previsioni come la manda OpenWeather, ridotta ai campi usati
function entry(isoUtc, min, max, icon = '01d') {
  return {
    dt: Date.parse(isoUtc) / 1000,
    main: { temp_min: min, temp_max: max },
    weather: [{ icon, description: `cielo ${icon}` }],
  }
}

// groupForecastByDay: raggruppamento, minima e massima, mezzogiorno, fuso, oggi escluso, tetto di 5 giorni
describe('groupForecastByDay', () => {
  it('raggruppa per giorno con minima, massima e icona più vicina a mezzogiorno', () => {
    const list = [
      entry('2026-12-11T22:00:00Z', 2, 4, '01n'), // 06 del 12 a Pechino
      entry('2026-12-12T04:00:00Z', 5, 9, '10d'), // 12 del 12
      entry('2026-12-12T10:00:00Z', 3, 7, '04n'), // 18 del 12
    ]
    expect(groupForecastByDay(list, BEIJING, NOW)).toEqual([
      { date: '2026-12-12', min: 2, max: 9, icon: '10d', description: 'cielo 10d' },
    ])
  })

  it('esclude oggi, secondo il giorno locale della città', () => {
    const list = [entry('2026-12-11T15:00:00Z', 1, 2)] // 23 dell'11 a Pechino: è ancora oggi
    expect(groupForecastByDay(list, BEIJING, NOW)).toEqual([])
  })

  it('usa il fuso della città: le 23 UTC a Pechino sono già il giorno dopo', () => {
    const list = [entry('2026-12-12T23:00:00Z', 1, 2)]
    expect(groupForecastByDay(list, 0, NOW)[0].date).toBe('2026-12-12')
    expect(groupForecastByDay(list, BEIJING, NOW)[0].date).toBe('2026-12-13')
  })

  it('tiene al massimo 5 giorni', () => {
    const list = Array.from({ length: 7 }, (_, index) => entry(`2026-12-${12 + index}T04:00:00Z`, 0, 1))
    const days = groupForecastByDay(list, BEIJING, NOW)
    expect(days).toHaveLength(5)
    expect(days.map(({ date }) => date)).toEqual(['2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16'])
  })
})
