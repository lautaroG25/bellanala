// Tallas disponibles. Tocar la talla elegida otra vez la desmarca.
export default function SizePicker({ tallas, valor, onChange }) {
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
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}
