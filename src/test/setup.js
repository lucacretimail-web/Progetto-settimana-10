import { afterEach } from 'vitest'
// Matcher di jest-dom (toBeInTheDocument, toHaveAttribute…) per Vitest
import '@testing-library/jest-dom/vitest'

// Pulizia dopo ogni test: Testing Library smonta da sola (globals: true in vite.config.js); il localStorage si svuota, così ricerche recenti e modalità notte non passano da un test all'altro
afterEach(() => {
  localStorage.clear()
})
