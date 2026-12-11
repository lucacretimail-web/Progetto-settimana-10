import { getUvLevel } from '../data/solar.js'
import './SolarRadiation.css'
import GaugePanel from './GaugePanel.jsx'

// Numeri con al più un decimale, alla italiana (2,4)
const NUMBER_FORMAT = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 })

// Simbolo: il sole a raggi appuntiti del cartello di pericolo per le radiazioni ottiche (ISO 7010 W027), disegnato a mano; 32 punte alternate fra 19 e 8, attorno al centro del triangolo
const SUN_CENTER = { x: 50, y: 57 }
const STAR_POINTS = Array.from({ length: 32 }, (_, index) => {
  const radius = index % 2 === 0 ? 19 : 8
  const angle = (index * Math.PI) / 16
  return `${SUN_CENTER.x + radius * Math.sin(angle)},${SUN_CENTER.y - radius * Math.cos(angle)}`
}).join(' ')

// SolarRadiation: raggi UV e radiazione solare nel pannello delle misure; nella vasca il cartello in rilievo, col bordo e il sole nel colore del livello; il livello è quello del massimo di oggi, che conta più del valore di adesso (di notte è sempre 0)
export default function SolarRadiation({ solar }) {
  const { name, tone, advice } = getUvLevel(solar.uvMax)
  const uvMax = NUMBER_FORMAT.format(solar.uvMax)
  const readings = [
    { name: 'UV adesso', value: NUMBER_FORMAT.format(solar.uv) },
    { name: 'UV massimo oggi', value: uvMax },
    { name: 'Radiazione solare', value: `${Math.round(solar.radiation)} W/m²` },
  ]

  return (
    <GaugePanel
      id="solar-title"
      title="Raggi UV e radiazione solare"
      gaugeLabel={`Indice UV massimo di oggi ${uvMax}: ${name.toLowerCase()}`}
      gaugeClassName={`solar-radiation solar-radiation--${tone}`}
      level={name}
      advice={advice}
      source="Scala UV dell'OMS; dati di Open-Meteo"
      readings={readings}
    >
      <svg className="solar-radiation__sign" viewBox="0 0 100 90">
        {/* Superficie gommata del cartello: in diagonale dalla luce all'ombra del rilievo */}
        <linearGradient id="solar-sign-surface" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--neu-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--neu-lo)' }} />
        </linearGradient>
        <polygon className="solar-radiation__plate" points="50,8 93,82 7,82" />
        <polygon className="solar-radiation__ink" points={STAR_POINTS} />
        <circle className="solar-radiation__ring" cx={SUN_CENTER.x} cy={SUN_CENTER.y} r="6.5" />
      </svg>
    </GaugePanel>
  )
}
