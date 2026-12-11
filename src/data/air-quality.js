// Livelli dell'indice di qualità dell'aria di OpenWeather (aqi da 1 a 5): nome, tono del colore (good verde, moderate ambra, bad rosso) e consiglio per la salute, nell'ordine dell'indice
export const AIR_LEVELS = [
  { name: 'Buona', tone: 'good', advice: "L'aria è pulita: puoi stare all'aperto quanto vuoi." },
  { name: 'Discreta', tone: 'good', advice: 'Aria accettabile. Solo le persone molto sensibili potrebbero avvertire qualche fastidio.' },
  { name: 'Moderata', tone: 'moderate', advice: "Chi soffre di asma o di problemi al cuore riduca gli sforzi lunghi all'aperto." },
  { name: 'Scarsa', tone: 'bad', advice: "Gola e respiro possono risentirne per tutti: limita le attività intense all'aperto." },
  { name: 'Pessima', tone: 'bad', advice: "Evita le attività all'aperto e tieni chiuse le finestre nelle ore peggiori." },
]

// Inquinanti mostrati accanto alla manopola: la chiave nei components di OpenWeather e il nome da leggere
export const AIR_POLLUTANTS = [
  { key: 'pm2_5', name: 'PM2.5' },
  { key: 'pm10', name: 'PM10' },
  { key: 'o3', name: 'Ozono' },
]
