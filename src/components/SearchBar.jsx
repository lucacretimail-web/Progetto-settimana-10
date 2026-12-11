import { useState } from 'react'
import { Alert } from 'react-bootstrap'
import { useNavigate } from 'react-router'
import { findCity } from '../api/weather.js'
import { getCityPath } from '../data/cities.js'
import { saveRecentCity } from '../utils/recent-cities.js'
import ErrorMessage from './ErrorMessage.jsx'
import './SearchBar.css'

// Testo dell'etichetta, letto anche come segnaposto, e id che lega etichetta e campo (la ricerca c'è una volta sola, nell'header)
const SEARCH_LABEL = 'Cerca una città'
const INPUT_ID = 'search-city'

// SearchBar: cerca la città all'invio e apre il suo dettaglio; se non c'è, avvisa e lascia la pagina com'è
export default function SearchBar() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [search, setSearch] = useState({ status: 'idle', term: '' })

  // Avviso per lo stato della ricerca; negli altri stati nessuno
  const message = {
    'not-found': `Nessuna città si chiama «${search.term}». Controlla il nome.`,
    error: 'Il servizio meteo non risponde. Riprova tra poco.',
  }[search.status]

  // Invio: campo vuoto → nessuna azione; altrimenti la città si verifica prima di cambiare pagina, e quella trovata va fra le ricerche recenti
  async function handleSubmit(event) {
    event.preventDefault()
    const term = text.trim()
    if (!term) return

    setSearch({ status: 'searching', term })
    try {
      const city = await findCity(term)
      if (!city) {
        setSearch({ status: 'not-found', term })
        return
      }
      saveRecentCity(city.name)
      setSearch({ status: 'idle', term: '' })
      setText('')
      navigate(getCityPath(city.name))
    } catch {
      setSearch({ status: 'error', term })
    }
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label htmlFor={INPUT_ID} className="visually-hidden">
        {SEARCH_LABEL}
      </label>
      <input
        id={INPUT_ID}
        type="search"
        className="search-bar__input"
        placeholder={SEARCH_LABEL}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className="neu-button" disabled={search.status === 'searching'}>
        <i className="bi bi-search" aria-hidden="true" /> Cerca
      </button>

      {message && (
        <Alert className="search-bar__alert">
          <ErrorMessage>{message}</ErrorMessage>
        </Alert>
      )}
    </form>
  )
}
