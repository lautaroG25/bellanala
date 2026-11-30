import Heading from '../components/atoms/Heading.jsx'
import Text from '../components/atoms/Text.jsx'
import Button from '../components/atoms/Button.jsx'

export default function NotFoundPage() {
  return (
    <section className="section section--cream">
      <div className="container notfound">
        <Heading level={1} className="section__title">No encontramos esa página</Heading>
        <Text muted>Puede que el producto ya no esté disponible.</Text>
        <Button to="/productos">Ver el catálogo</Button>
      </div>
    </section>
  )
}
