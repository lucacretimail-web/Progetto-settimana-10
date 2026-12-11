import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ForecastChart from './ForecastChart.jsx'

// Due giorni di prova: sabato 12 e domenica 13 dicembre 2026
const DAYS = [
  { date: '2026-12-12', min: 7, max: 13, icon: '01d', description: 'cielo sereno' },
  { date: '2026-12-13', min: -2, max: 4, icon: '13d', description: 'neve' },
]

// ForecastChart: etichette di fine linea, giorni leggibili da tastiera, riquadro al focus e al passaggio del mouse
describe('ForecastChart', () => {
  it("nomina le due linee alla fine, coi valori dell'ultimo giorno", () => {
    render(<ForecastChart days={DAYS} />)
    expect(screen.getByText('Massima 4°')).toBeInTheDocument()
    expect(screen.getByText('Minima −2°')).toBeInTheDocument()
  })

  it('ogni giorno si raggiunge da tastiera e mostra i suoi valori', async () => {
    const user = userEvent.setup()
    render(<ForecastChart days={DAYS} />)
    await user.tab()
    expect(screen.getByRole('img', { name: 'sabato: massima 13°, minima 7°' })).toHaveFocus()
    expect(screen.getByText('sabato')).toBeInTheDocument()
  })

  it('al passaggio del mouse mostra il riquadro del giorno e lo toglie uscendo', () => {
    const { container } = render(<ForecastChart days={DAYS} />)
    fireEvent.pointerEnter(screen.getByRole('img', { name: /domenica/ }))
    expect(screen.getByText('domenica')).toBeInTheDocument()

    fireEvent.pointerLeave(container.querySelector('.forecast-chart__plot'))
    expect(screen.queryByText('domenica')).not.toBeInTheDocument()
  })
})
