import { useState } from 'react'
import { PALETAS, paletaDe } from '../../content/paletas.js'

// Elegir un color: un desplegable con las paletas (Classic, Marinos, ...) y debajo los colores de la paleta elegida.
export default function SelectorColor({ etiqueta, valor, onChange }) {
  const [paleta, setPaleta] = useState(() => paletaDe(valor))
  const actual = PALETAS.find((p) => p.id === paleta) ?? PALETAS[0]
  const elegido = actual.colores.find((c) => c.hex === valor)
  return (
    <div className="selcolor">
      <label className="probador__campo">
        <span>{etiqueta}</span>
        <select value={paleta} onChange={(e) => setPaleta(e.target.value)} aria-label={`Paleta de ${etiqueta.toLowerCase()}`}>
          {PALETAS.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
        </select>
      </label>
      <ul className="selcolor__lista">
        {actual.colores.map((c) => (
          <li key={c.nombre}>
            <button
              type="button"
              className={`selcolor__muestra ${c.hex === valor ? 'selcolor__muestra--activa' : ''}`.trim()}
              style={{ background: c.hex }}
              title={c.nombre}
              aria-label={c.nombre}
              aria-pressed={c.hex === valor}
              onClick={() => onChange(c.hex)}
            />
          </li>
        ))}
      </ul>
      <p className="probador__nota selcolor__nombre">{elegido ? elegido.nombre : 'Color de otra paleta'}</p>
    </div>
  )
}
