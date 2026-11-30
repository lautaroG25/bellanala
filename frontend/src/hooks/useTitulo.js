import { useEffect } from 'react'
import { SITE } from '../config/site.js'

export function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | ${SITE.nombre}` : SITE.nombre
  }, [titulo])
}
