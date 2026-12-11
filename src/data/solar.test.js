import { describe, expect, it } from 'vitest'
import { getUvLevel } from './solar.js'

// getUvLevel: arrotondamento ai confini della scala e livello estremo senza tetto
describe('getUvLevel', () => {
  it("arrotonda all'intero prima di scegliere il livello", () => {
    expect(getUvLevel(2.4).name).toBe('Basso')
    expect(getUvLevel(2.6).name).toBe('Moderato')
  })

  it('oltre 10 il livello è estremo', () => {
    expect(getUvLevel(13).name).toBe('Estremo')
  })
})
