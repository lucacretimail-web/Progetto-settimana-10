import { describe, expect, it } from 'vitest'
import { getRadiationLevel } from './radiation.js'

// getRadiationLevel: i confini fra normale, elevata e alta
describe('getRadiationLevel', () => {
  it('sotto 0,3 µSv/h è normale, anche a zero', () => {
    expect(getRadiationLevel(0).name).toBe('Normale')
    expect(getRadiationLevel(0.12).name).toBe('Normale')
  })

  it('da 0,3 a 1 è elevata, da 1 in su alta', () => {
    expect(getRadiationLevel(0.3).name).toBe('Elevata')
    expect(getRadiationLevel(1).name).toBe('Alta')
  })
})
