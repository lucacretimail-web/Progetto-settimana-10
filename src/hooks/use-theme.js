import { useEffect, useState } from 'react'

// Chiave del localStorage che ricorda la scelta della modalità notte
const STORAGE_KEY = 'meteo-theme'

// Modalità iniziale: la scelta salvata, altrimenti quella del sistema
function getInitialIsDark() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return saved === 'dark'
  } catch {
    // localStorage non disponibile (navigazione privata, permessi): si segue il sistema
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

// useTheme: modalità notte, scritta in data-theme su <html> e salvata a ogni cambio
export function useTheme() {
  const [isDark, setIsDark] = useState(getInitialIsDark)

  // Documento: il CSS dei cieli legge data-theme
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  // Cambio di modalità: la scelta vale anche per le visite dopo, se il localStorage c'è
  function toggleTheme() {
    const nextIsDark = !isDark
    setIsDark(nextIsDark)
    try {
      localStorage.setItem(STORAGE_KEY, nextIsDark ? 'dark' : 'light')
    } catch {
      // Senza localStorage la scelta dura fino alla chiusura della pagina
    }
  }

  return { isDark, toggleTheme }
}
