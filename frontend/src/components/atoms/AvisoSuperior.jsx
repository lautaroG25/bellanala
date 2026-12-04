import { SITE } from '../../config/site.js'

// Franja azul oscura arriba de todo con un aviso corto. El texto se cambia en config/site.js (aviso).
export default function AvisoSuperior() {
  if (!SITE.aviso) return null
  return <div className="aviso">{SITE.aviso}</div>
}
