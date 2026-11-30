// Chips para filtrar el catálogo por categoría ("" = todas).
export default function CategoryFilter({ categorias, activa, onChange }) {
  const chip = (slug, nombre) => (
    <button
      key={slug || 'todos'}
      type="button"
      className={`chip chip--btn ${activa === slug ? 'chip--active' : ''}`.trim()}
      aria-pressed={activa === slug}
      onClick={() => onChange(slug)}
    >
      {nombre}
    </button>
  )
  return (
    <div className="filter" role="group" aria-label="Categorías">
      {chip('', 'Todos')}
      {categorias.map((c) => chip(c.slug, c.nombre))}
    </div>
  )
}
