// Livelli dell'indice UV dell'OMS: fino a quale valore (arrotondato all'intero) vale ognuno, nome, tono del colore (come la qualità dell'aria) e consiglio per la salute
export const UV_LEVELS = [
  { max: 2, name: 'Basso', tone: 'good', advice: "Nessuna protezione necessaria: puoi stare all'aperto tranquillo." },
  { max: 5, name: 'Moderato', tone: 'moderate', advice: "Nelle ore centrali cerca l'ombra; cappello, occhiali da sole e crema protettiva." },
  { max: 7, name: 'Alto', tone: 'bad', advice: 'Proteggiti: ombra a mezzogiorno, cappello, occhiali e crema ad alta protezione.' },
  { max: 10, name: 'Molto alto', tone: 'bad', advice: 'Evita il sole tra le 11 e le 16 e proteggiti con cura, anche all’ombra.' },
  { max: Infinity, name: 'Estremo', tone: 'bad', advice: 'Evita di uscire nelle ore centrali: la pelle si scotta in pochi minuti.' },
]

// getUvLevel: il livello dell'OMS per un indice UV, arrotondato all'intero come vuole la scala (2,4 → basso, 2,6 → moderato)
export function getUvLevel(uv) {
  return UV_LEVELS.find(({ max }) => Math.round(uv) <= max)
}
