import './GaugePanel.css'

// GaugePanel: pannello di una misura del dettaglio (qualità dell'aria, raggi UV, radioattività); al centro la vasca affondata con la misura (children), da una parte livello, consiglio e fonte, dall'altra i valori
export default function GaugePanel({ id, title, gaugeLabel, gaugeClassName = '', level, advice, source, readings, children }) {
  return (
    <section className="gauge-panel" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="gauge-panel__panel">
        <div className={`gauge-panel__gauge ${gaugeClassName}`} role="img" aria-label={gaugeLabel}>
          {children}
        </div>

        <div className="gauge-panel__summary">
          <p className="gauge-panel__level">{level}</p>
          <p>{advice}</p>
          <p className="gauge-panel__source">{source}</p>
        </div>

        <dl className="gauge-panel__readings">
          {readings.map(({ name, value }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
