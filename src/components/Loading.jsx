import { Spinner } from 'react-bootstrap'

// Loading: spinner e testo, annunciati agli screen reader come stato della pagina
export default function Loading({ children }) {
  return (
    <p className="loading" role="status">
      <Spinner animation="border" size="sm" aria-hidden="true" /> {children}
    </p>
  )
}
