import { useTheme } from '../hooks/use-theme.js'
import './ThemeToggle.css'

// ThemeToggle: interruttore della modalità notte; lo stato lo dice aria-pressed, l'icona lo mostra
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button type="button" className="neu-button theme-toggle" aria-pressed={isDark} onClick={toggleTheme}>
      <i className={isDark ? 'bi bi-moon-fill' : 'bi bi-moon'} aria-hidden="true" />
      <span className="visually-hidden">Modalità notte</span>
    </button>
  )
}
