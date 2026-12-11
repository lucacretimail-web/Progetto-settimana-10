import { useState } from 'react'
import { getChartPoints } from '../utils/chart.js'
import { formatTemperature } from '../utils/temperature.js'
import './ForecastChart.css'

// Giorno della settimana, breve per l'asse e lungo per il riquadro; la data è già quella locale della città, quindi si legge in UTC
const WEEKDAY_SHORT = new Intl.DateTimeFormat('it-IT', { weekday: 'short', timeZone: 'UTC' })
const WEEKDAY_LONG = new Intl.DateTimeFormat('it-IT', { weekday: 'long', timeZone: 'UTC' })

// Distanza minima fra le due etichette di fine linea, in % dell'altezza: sotto, si sovrapporrebbero
const LABEL_GAP = 14

// Linea del grafico: i punti in coordinate 0-100 per la polyline
function toPolyline(points, key) {
  return points.map((point) => `${point.x},${point[key]}`).join(' ')
}

// ForecastChart: massime e minime dei prossimi giorni come due linee; la tabella dei valori sono le card sopra.
// Linea verticale e riquadro coi valori al passaggio del mouse e al focus da tastiera
export default function ForecastChart({ days }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const points = getChartPoints(days)
  const last = points.at(-1)
  const columnWidth = 100 / Math.max(days.length - 1, 1)
  const active = activeIndex === null ? null : { day: days[activeIndex], point: points[activeIndex] }

  return (
    <section className="forecast-chart" aria-labelledby="forecast-chart-title">
      <h2 id="forecast-chart-title">Andamento delle temperature</h2>
      <div className="forecast-chart__panel">
        <div className="forecast-chart__plot" onPointerLeave={() => setActiveIndex(null)}>
          <svg className="forecast-chart__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline className="forecast-chart__line forecast-chart__line--max" points={toPolyline(points, 'maxY')} />
            <polyline className="forecast-chart__line forecast-chart__line--min" points={toPolyline(points, 'minY')} />
          </svg>

          {points.map(({ x, maxY, minY }) => (
            <span key={x} aria-hidden="true">
              <span className="forecast-chart__dot forecast-chart__dot--max" style={{ left: `${x}%`, top: `${maxY}%` }} />
              <span className="forecast-chart__dot forecast-chart__dot--min" style={{ left: `${x}%`, top: `${minY}%` }} />
            </span>
          ))}

          <span className="forecast-chart__end forecast-chart__end--max" style={{ top: `${last.maxY}%` }} aria-hidden="true">
            Massima {formatTemperature(days.at(-1).max)}
          </span>
          <span
            className="forecast-chart__end forecast-chart__end--min"
            style={{ top: `${Math.max(last.minY, last.maxY + LABEL_GAP)}%` }}
            aria-hidden="true"
          >
            Minima {formatTemperature(days.at(-1).min)}
          </span>

          {active && (
            <>
              <span className="forecast-chart__crosshair" style={{ left: `${active.point.x}%` }} aria-hidden="true" />
              <span
                className={active.point.x > 50 ? 'forecast-chart__tooltip forecast-chart__tooltip--left' : 'forecast-chart__tooltip'}
                style={{ left: `${active.point.x}%` }}
                aria-hidden="true"
              >
                <span className="forecast-chart__tooltip-day">{WEEKDAY_LONG.format(new Date(active.day.date))}</span>
                <span>
                  <span className="forecast-chart__key forecast-chart__key--max" /> <strong>{formatTemperature(active.day.max)}</strong> massima
                </span>
                <span>
                  <span className="forecast-chart__key forecast-chart__key--min" /> <strong>{formatTemperature(active.day.min)}</strong> minima
                </span>
              </span>
            </>
          )}

          {days.map(({ date, min, max }, index) => (
            <span
              key={date}
              className="forecast-chart__hit"
              style={{ left: `${points[index].x - columnWidth / 2}%`, width: `${columnWidth}%` }}
              role="img"
              tabIndex={0}
              aria-label={`${WEEKDAY_LONG.format(new Date(date))}: massima ${formatTemperature(max)}, minima ${formatTemperature(min)}`}
              onPointerEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
            />
          ))}
        </div>

        <ol className="forecast-chart__days" aria-hidden="true">
          {days.map(({ date }, index) => (
            <li key={date} style={{ left: `${points[index].x}%` }}>
              {WEEKDAY_SHORT.format(new Date(date))}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
