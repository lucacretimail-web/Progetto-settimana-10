import { getRadiationLevel, RADIATION_LEVELS } from '../data/radiation.js'
import GaugePanel from './GaugePanel.jsx'
import './Radioactivity.css'

// Quadrante: fondo scala 1,5 µSv/h su un arco di 240° (da −120° a +120°, 0° in alto); il viewBox 100 × 100 copre tutta la vasca, quindi col centro a 50, 50 l'arco segue il bordo del cerchio
const SCALE_MAX = 1.5
const ARC_DEGREES = 240
const CENTER = { x: 50, y: 50 }
const RADIUS = 40

// Numeri e date alla italiana: la dose con due decimali, i numeri della scala con al più uno, il giorno della lettura per esteso
const DOSE_FORMAT = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const SCALE_FORMAT = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 })
const DATE_FORMAT = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })

// Stacco fra due zone, in gradi per parte: le punte arrotondate (raggio 3,5 su un arco di raggio 40) si toccano sotto i 5°
const ZONE_GAP = 6

// angleAt: angolo del quadrante per una dose, in gradi da −120 a +120; oltre il fondo scala la lancetta resta in fondo
function angleAt(dose) {
  return (Math.min(dose, SCALE_MAX) / SCALE_MAX) * ARC_DEGREES - ARC_DEGREES / 2
}

// pointAtAngle: punto a un angolo, alla distanza data dal centro
function pointAtAngle(degrees, radius) {
  const angle = degrees * (Math.PI / 180)
  return { x: CENTER.x + radius * Math.sin(angle), y: CENTER.y - radius * Math.cos(angle) }
}

// pointAt: punto del quadrante per una dose
function pointAt(dose, radius) {
  return pointAtAngle(angleAt(dose), radius)
}

// Confini della scala: lo zero e il massimo di ogni livello; quello dell'ultimo, senza tetto, si ferma al fondo scala
const BOUNDS = [0, ...RADIATION_LEVELS.map(({ max }) => Math.min(max, SCALE_MAX))]

// Zone colorate: un arco per livello fra i suoi due confini, accorciato dove tocca la zona vicina, così le punte tonde restano staccate
const ZONES = RADIATION_LEVELS.map(({ tone }, index) => {
  const isFirst = index === 0
  const isLast = index === RADIATION_LEVELS.length - 1
  const from = pointAtAngle(angleAt(BOUNDS[index]) + (isFirst ? 0 : ZONE_GAP), RADIUS)
  const to = pointAtAngle(angleAt(BOUNDS[index + 1]) - (isLast ? 0 : ZONE_GAP), RADIUS)
  return { tone, path: `M ${from.x} ${from.y} A ${RADIUS} ${RADIUS} 0 0 1 ${to.x} ${to.y}` }
})

// Tacche coi numeri, una per confine: il valore scritto e i punti di tacca ed etichetta
const TICKS = BOUNDS.map((dose) => ({
  value: SCALE_FORMAT.format(dose),
  outer: pointAt(dose, RADIUS + 4),
  inner: pointAt(dose, RADIUS - 7),
  label: pointAt(dose, RADIUS - 16),
}))

// Radioactivity: la radioattività del sensore Safecast della città nel pannello delle misure; nella vasca un contatore analogico con la lancetta sulla dose e le zone verde, gialla e rossa
export default function Radioactivity({ radiation }) {
  const { name, advice } = getRadiationLevel(radiation.dose)
  const dose = `${DOSE_FORMAT.format(radiation.dose)} µSv/h`
  const capturedAt = DATE_FORMAT.format(new Date(radiation.capturedAt))
  const readings = [
    { name: 'Dose', value: dose },
    { name: 'Colpi al minuto', value: `${Math.round(radiation.cpm)} cpm` },
    { name: 'Ultima lettura', value: capturedAt },
  ]

  return (
    <GaugePanel
      id="radioactivity-title"
      title="Radioattività"
      gaugeLabel={`Dose ${dose}: ${name.toLowerCase()}`}
      level={name}
      advice={advice}
      source={`Sensore volontario Safecast a ${radiation.km} km; ultima lettura: ${capturedAt}. Non è una misura della città né di oggi; valore indicativo, convertito dai colpi al minuto.`}
      readings={readings}
    >
      <svg className="radioactivity__meter" viewBox="0 0 100 100">
        <g className="radioactivity__zones">
          {ZONES.map(({ tone, path }) => (
            <path key={tone} className={`radioactivity__zone radioactivity__zone--${tone}`} d={path} />
          ))}
        </g>
        {TICKS.map(({ value, outer, inner, label }) => (
          <g key={value}>
            <line className="radioactivity__tick" x1={outer.x} y1={outer.y} x2={inner.x} y2={inner.y} />
            <text className="radioactivity__label" x={label.x} y={label.y} textAnchor="middle" dominantBaseline="central">
              {value}
            </text>
          </g>
        ))}
        <text className="radioactivity__unit" x={CENTER.x} y={CENTER.y + 24} textAnchor="middle">
          µSv/h
        </text>
        {/* Lancetta: disegnata verso l'alto e girata sulla dose dal gruppo, così le micro-oscillazioni del CSS ruotano attorno al perno e si sommano alla lettura */}
        <g transform={`rotate(${angleAt(radiation.dose)} ${CENTER.x} ${CENTER.y})`}>
          <line
            className="radioactivity__needle"
            x1={CENTER.x}
            y1={CENTER.y}
            x2={CENTER.x}
            y2={CENTER.y - (RADIUS - 4)}
            style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
          />
        </g>
        <circle className="radioactivity__pivot" cx={CENTER.x} cy={CENTER.y} r="5" />
      </svg>
    </GaugePanel>
  )
}
