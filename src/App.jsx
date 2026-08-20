import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import AvisoLegal from './pages/AvisoLegal'
import Beneficios from './pages/Beneficios'
import Contacto from './pages/Contacto'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Privacidad from './pages/Privacidad'
import Servicios from './pages/Servicios'

/**
 * Enrutamiento SPA con React Router.
 * Las secciones principales viven también como rutas dedicadas.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="beneficios" element={<Beneficios />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="privacidad" element={<Privacidad />} />
          <Route path="aviso-legal" element={<AvisoLegal />} />
          <Route path="inicio" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
