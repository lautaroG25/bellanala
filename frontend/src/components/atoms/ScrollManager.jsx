import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Al cambiar de página vuelve arriba; si la dirección trae "#seccion" baja hasta esa sección.
export default function ScrollManager() {
  const { key, hash } = useLocation()
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else window.scrollTo(0, 0)
  }, [key, hash])
  return null
}
