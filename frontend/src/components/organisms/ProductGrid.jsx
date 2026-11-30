import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ productos }) {
  return (
    <ul className="grid">
      {productos.map((p, i) => (
        <li key={p.id}>
          <ProductCard producto={p} indice={i} />
        </li>
      ))}
    </ul>
  )
}
