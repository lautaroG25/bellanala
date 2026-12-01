import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Logo from '../atoms/Logo.jsx'
import NavBar from './NavBar.jsx'

// Arriba: logo grande (se va con el scroll). Debajo: barra fija con el menú.
// Cuando el logo grande sale de la pantalla, el logo chico aparece en la barra.
// En celular la barra tiene el logo a la izquierda y el botón del menú (hamburguesa) a la derecha.
export default function Header() {
  const grande = useRef(null)
  const [grandeVisible, setGrandeVisible] = useState(true)
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { key } = useLocation()

  useEffect(() => {
    const el = grande.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const obs = new IntersectionObserver(([e]) => setGrandeVisible(e.isIntersecting))
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Al navegar (o tocar un enlace del menú) el menú se cierra; Escape también lo cierra.
  useEffect(() => setMenuAbierto(false), [key])
  useEffect(() => {
    if (!menuAbierto) return undefined
    const alTeclear = (e) => e.key === 'Escape' && setMenuAbierto(false)
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [menuAbierto])

  return (
    <>
      <header className="header" ref={grande}>
        <Logo />
      </header>
      <div className={`topbar ${grandeVisible ? '' : 'topbar--scrolled'}`.trim()}>
        <div className="topbar__inner">
          <div className="topbar__logo">
            <Logo compact />
          </div>
          <button
            type="button"
            className="topbar__toggle"
            aria-expanded={menuAbierto}
            aria-controls="menu-principal"
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuAbierto((v) => !v)}
          >
            <span className="topbar__bars" aria-hidden="true" />
          </button>
          <NavBar abierto={menuAbierto} />
        </div>
      </div>
    </>
  )
}
