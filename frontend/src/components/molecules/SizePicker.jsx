import { formatPrecio } from '../../content/format.js'

// Tallas disponibles. Tocar la talla elegida otra vez la desmarca.
export default function SizePicker({ tallas, valor, onChange, precios = {} }) {
  return (
    <div className="sizes" role="group" aria-label="Tallas disponibles">
      <span className="sizes__label">Tallas disponibles</span>
      <div className="sizes__list">
        {tallas.map((t) => (
          <button
            key={t}
            type="button"
            className={`chip chip--btn ${valor === t ? 'chip--active' : ''}`.trim()}
            aria-pressed={valor === t}
            onClick={() => onChange(valor === t ? '' : t)}
          >
            {t}{precios[t] ? ` · ${formatPrecio(precios[t])}` : ''}
          </button>
        ))}
      </div>
    </div>
  )
}
