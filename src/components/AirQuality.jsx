import { AIR_LEVELS, AIR_POLLUTANTS } from '../data/air-quality.js'
import './AirQuality.css'
import GaugePanel from './GaugePanel.jsx'

// Manopola: tre anelli di pallini, uno ogni 10°; il livello massimo dell'indice è 5
const RINGS = [0, 1, 2]
const DOTS_PER_RING = 36
const MAX_LEVEL = 5

// AirQuality: la qualità dell'aria della città nel pannello delle misure; nella vasca la manopola coi pallini accesi fino al livello, verdi, ambra o rossi secondo il tono
export default function AirQuality({ air }) {
  const level = air.main.aqi
  const { name, tone, advice } = AIR_LEVELS[level - 1]
  const litDots = Math.round((level / MAX_LEVEL) * DOTS_PER_RING)
  const readings = AIR_POLLUTANTS.map(({ key, name: pollutant }) => ({
    name: pollutant,
    value: `${Math.round(air.components[key])} µg/m³`,
  }))

  return (
    <GaugePanel
      id="air-quality-title"
      title="Qualità dell’aria"
      gaugeLabel={`Indice ${level} su ${MAX_LEVEL}: ${name.toLowerCase()}`}
      gaugeClassName={`air-quality__dial air-quality__dial--${tone}`}
      level={name}
      advice={advice}
      source="Indice di OpenWeather, da 1 (buona) a 5 (pessima)"
      readings={readings}
    >
      {RINGS.map((ring) =>
        Array.from({ length: DOTS_PER_RING }, (_, index) => (
          <span
            key={`${ring}-${index}`}
            className={index < litDots ? 'air-quality__dot air-quality__dot--lit' : 'air-quality__dot'}
            style={{ '--ring': ring, '--angle': `${index * (360 / DOTS_PER_RING)}deg` }}
          />
        )),
      )}
      <span className="air-quality__value">
        <span className="air-quality__number">{level}</span>
        <span className="air-quality__scale">su {MAX_LEVEL}</span>
      </span>
    </GaugePanel>
  )
}
