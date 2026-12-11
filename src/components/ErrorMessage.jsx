import './ErrorMessage.css'

// ErrorMessage: il fulmine accanto al testo dell'errore; il contenitore (Alert, titolo) lo sceglie chi lo usa
export default function ErrorMessage({ children }) {
  return (
    <span className="error-message">
      <i className="bi bi-lightning-charge-fill error-message__bolt" aria-hidden="true" />
      {children}
    </span>
  )
}
