import { Link } from 'react-router'
import { DEFAULT_CITY, getCityPath } from '../data/cities.js'

// NotFound: pagina 404, con le uscite verso la home e verso il meteo della città di default
export default function NotFound() {
  return (
    <section>
      <h1>Questa pagina non esiste</h1>
      <p>L’indirizzo non corrisponde a nessuna pagina dell’app.</p>
      <p className="d-flex gap-3">
        <Link to="/">Torna alla home</Link>
        <Link to={getCityPath(DEFAULT_CITY)}>Meteo di {DEFAULT_CITY}</Link>
      </p>
    </section>
  )
}
