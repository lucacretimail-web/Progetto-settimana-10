import { describe, expect, it } from 'vitest'
import { getSkyAndIcon } from './skies.js'

// getSkyAndIcon: giorno e notte, condizioni uguali di notte, codice sconosciuto
describe('getSkyAndIcon', () => {
  it('distingue giorno e notte per il sereno', () => {
    expect(getSkyAndIcon('01d')).toEqual({ sky: 'clear-day', icon: 'bi-sun' })
    expect(getSkyAndIcon('01n')).toEqual({ sky: 'night', icon: 'bi-moon-stars' })
  })

  it('la pioggia ha lo stesso cielo di giorno e di notte', () => {
    expect(getSkyAndIcon('10n')).toEqual({ sky: 'rain', icon: 'bi-cloud-rain' })
  })

  it('un codice sconosciuto o mancante dà il cielo neutro', () => {
    expect(getSkyAndIcon('99d')).toEqual({ sky: 'base', icon: 'bi-cloud' })
    expect(getSkyAndIcon(undefined)).toEqual({ sky: 'base', icon: 'bi-cloud' })
  })
})
