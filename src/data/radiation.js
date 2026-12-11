// Tubi Geiger dei sensori: il campo dei colpi al minuto (cpm) e quanti cpm fanno 1 µSv/h, i fattori che usa Safecast (indicativi)
export const GEIGER_TUBES = [
  { key: 'lnd_7318u', cpmPerMicrosievert: 334 },
  { key: 'lnd_7318c', cpmPerMicrosievert: 334 },
  { key: 'lnd_712u', cpmPerMicrosievert: 108 },
]

// Livelli della dose: sotto quale valore in µSv/h vale ognuno, nome, tono del colore e consiglio; il fondo naturale sta sotto 0,3
export const RADIATION_LEVELS = [
  { max: 0.3, name: 'Normale', tone: 'good', advice: 'È il fondo naturale che c’è ovunque: nessuna precauzione.' },
  { max: 1, name: 'Elevata', tone: 'moderate', advice: 'Più alta del fondo naturale: segui le comunicazioni delle autorità locali.' },
  { max: Infinity, name: 'Alta', tone: 'bad', advice: 'Valore anomalo: segui le indicazioni della protezione civile.' },
]

// getRadiationLevel: il livello per una dose in µSv/h
export function getRadiationLevel(dose) {
  return RADIATION_LEVELS.find(({ max }) => dose < max)
}
