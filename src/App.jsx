import { useState } from 'react'
import { Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import { BASE_SKY } from './data/skies.js'
import CityDetail from './pages/CityDetail.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

// App: il cielo della pagina in data-sky, l'header comune e, sotto, la vista della rotta; ogni indirizzo che non corrisponde (anche /meteo senza città) va alla 404
export default function App() {
  const [sky, setSky] = useState(BASE_SKY)

  return (
    <div className="app" data-sky={sky}>
      <Header />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meteo/:cityName" element={<CityDetail onSkyChange={setSky} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
