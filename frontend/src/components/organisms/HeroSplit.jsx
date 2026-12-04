import HeroPanel from '../molecules/HeroPanel.jsx'

// Inicio: dos secciones en horizontal, cada una con su color. Factory a la izquierda (arriba en celular) y Productos a la derecha.
export default function HeroSplit() {
  return (
    <section className="hero" aria-label="Secciones principales">
      <HeroPanel
        color="blue"
        titulo="Bellanala Factory"
        boton="Ver cómo comprar"
        to="/#categorias"
        botonColor="white"
        destacado="Si no lo tenemos, lo diseñamos"
        detalles={[
          'Accesorios de tela y sublimación por mayor y a pedido.',
          'Ideal para emprendimientos, empresas y regalos.',
        ]}
      />
      <HeroPanel
        color="pink"
        titulo="Productos"
        boton="Ver productos"
        to="/productos"
        botonColor="white"
        destacado="Mirá nuestro variado catálogo"
        detalles={['Si no está lo que buscás, contactanos y lo diseñamos juntos.']}
      />
    </section>
  )
}
