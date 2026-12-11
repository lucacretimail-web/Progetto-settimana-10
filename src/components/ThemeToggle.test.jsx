import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ThemeToggle from './ThemeToggle.jsx'

// Impostazione del sistema simulata: jsdom non ha matchMedia, quindi non c'è una funzione da spiare con spyOn e si aggiunge con stubGlobal
function mockSystemDark(isDark) {
  vi.stubGlobal('matchMedia', () => ({ matches: isDark }))
}

// Pulsante della modalità notte, trovato per nome come lo trova uno screen reader
function getToggle() {
  return screen.getByRole('button', { name: 'Modalità notte' })
}

// Pulizia: niente impostazioni simulate fra un test e l'altro (il localStorage lo svuota il setup)
afterEach(() => {
  vi.unstubAllGlobals()
})

// ThemeToggle: modalità iniziale, cambio, scelta salvata
describe('ThemeToggle', () => {
  it('senza scelta salvata segue il sistema', () => {
    mockSystemDark(true)
    render(<ThemeToggle />)
    expect(getToggle()).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('la scelta salvata vince sul sistema', () => {
    mockSystemDark(false)
    localStorage.setItem('meteo-theme', 'dark')
    render(<ThemeToggle />)
    expect(getToggle()).toHaveAttribute('aria-pressed', 'true')
  })

  it('il click accende e spegne la modalità e salva la scelta', async () => {
    mockSystemDark(false)
    const user = userEvent.setup()
    render(<ThemeToggle />)
    expect(getToggle()).toHaveAttribute('aria-pressed', 'false')

    await user.click(getToggle())
    expect(getToggle()).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('meteo-theme')).toBe('dark')

    await user.click(getToggle())
    expect(getToggle()).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('meteo-theme')).toBe('light')
  })
})
