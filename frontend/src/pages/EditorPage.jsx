import { useEffect } from 'react'
import ProductEditor from '../components/organisms/ProductEditor.jsx'
import { useTitulo } from '../hooks/useTitulo.js'

// Página oculta: no está en el menú ni en ningún enlace y pide a los buscadores que no la indexen.
// Se entra escribiendo /editar-productos en la dirección.
export default function EditorPage() {
  useTitulo('Editor de productos')
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])
  return (
    <section className="section section--cream">
      <div className="container">
        <ProductEditor />
      </div>
    </section>
  )
}
