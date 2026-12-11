import './Logo.css'

// Denti dell'ingranaggio: gli angoli, uno ogni 36°
const GEAR_TEETH = Array.from({ length: 10 }, (_, index) => index * 36)

// Logo: insegna anni '50 con la scritta su due righe e l'ingranaggio pieno nell'inchiostro, col 76 in una vasca affondata come la manopola dell'aria; decorativo, il nome lo legge il link che lo contiene
export default function Logo() {
  return (
    <span className="logo" aria-hidden="true">
      <span className="logo__words">
        <span className="logo__small">Stazione</span>
        <span className="logo__big">Meteo</span>
      </span>

      <span className="logo__gear">
        <svg viewBox="0 0 48 48">
          {GEAR_TEETH.map((angle) => (
            <rect key={angle} x="20" y="1.5" width="8" height="9" rx="2" transform={`rotate(${angle} 24 24)`} />
          ))}
          <circle cx="24" cy="24" r="17" />
        </svg>
        <span className="logo__well">76</span>
      </span>
    </span>
  )
}
