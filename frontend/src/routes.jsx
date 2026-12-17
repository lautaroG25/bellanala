import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/templates/MainLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import EditorPage from './pages/EditorPage.jsx'
// El probador pesa más (imágenes de tela y sombras): se descarga solo al entrar a /probador.
const ProbadorPage = lazy(() => import('./pages/ProbadorPage.jsx'))
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="productos" element={<CatalogPage />} />
        <Route path="productos/:id" element={<ProductPage />} />
        <Route path="editar-productos" element={<EditorPage />} />
        <Route path="probador" element={<Suspense fallback={null}><ProbadorPage /></Suspense>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
