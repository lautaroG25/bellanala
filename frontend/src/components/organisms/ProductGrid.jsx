import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ productos, className = '' }) {
  return (
    <ul className={`grid ${className}`.trim()}>
      {productos.map((p, i) => (
        <li key={p.id}>
          <ProductCard producto={p} indice={i} />
        </li>
      ))}
    </ul>
  )
}
