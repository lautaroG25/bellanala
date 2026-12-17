import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Probador from '../components/organisms/Probador.jsx'
import Heading from '../components/atoms/Heading.jsx'
import { useTitulo } from '../hooks/useTitulo.js'

// Probador de diseños. Pide a los buscadores que no la indexen. /probador?modelo=totebag abre directo la tote bag.
export default function ProbadorPage() {
  useTitulo('Probador de diseños')
  const [params] = useSearchParams()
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
        <Heading level={1} className="section__title">Probá tu diseño</Heading>
        <Probador modeloInicial={params.get('modelo') ?? 'remera'} />
      </div>
    </section>
  )
}
