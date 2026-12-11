// Chiave del localStorage e quante ricerche si tengono
const STORAGE_KEY = 'meteo-recenti'
const MAX_RECENT = 5

// loadRecentCities: le città cercate, la più recente prima; vuota se non ce ne sono o il localStorage non c'è
export function loadRecentCities() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// saveRecentCity: la città va in cima, senza doppioni (maiuscole comprese), e oltre la quinta le vecchie escono
export function saveRecentCity(name) {
  const others = loadRecentCities().filter((saved) => saved.toLowerCase() !== name.toLowerCase())
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([name, ...others].slice(0, MAX_RECENT)))
  } catch {
    // Senza localStorage la ricerca non si ricorda
  }
}
