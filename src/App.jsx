import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout'
import Home        from './pages/Home'
import Carta       from './pages/Carta'
import Cumple      from './pages/Cumple'
import Fotos       from './pages/Fotos'
import Versiculo   from './pages/Versiculo'
import Juegos      from './pages/Juegos'
import NotFound    from './pages/NotFound'

// Actualiza el <title> de cada página para SEO
const pageTitles = {
  '/':          'Para Jackeline ✦ Inicio',
  '/carta':     'Carta para ti — Jackeline Siavichay',
  '/cumple':    'Feliz Cumpleaños Jackie ✦',
  '/fotos':     'Fotos',
  '/versiculo': 'Versículo del Día — 1 Pedro 5:7',
  '/juegos':    'Minijuegos para Jackie ✦',
}

function TitleUpdater() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = pageTitles[pathname] || 'Para Jackeline ✦'
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <TitleUpdater />
      <Layout>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/carta"     element={<Carta />} />
          <Route path="/cumple"    element={<Cumple />} />
          <Route path="/fotos"     element={<Fotos />} />
          <Route path="/versiculo" element={<Versiculo />} />
          <Route path="/juegos"    element={<Juegos />} />
          <Route path="*"          element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  )
}
