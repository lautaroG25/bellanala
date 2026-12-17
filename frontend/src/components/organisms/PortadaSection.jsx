import { Link } from 'react-router-dom'
import Heading from '../atoms/Heading.jsx'
import Button from '../atoms/Button.jsx'
import Image from '../atoms/Image.jsx'
import { resolverImagen } from '../../content/imagenes.js'

// Primera sección del inicio: mensaje principal, dos botones (empresas / regalos) y foto de portada.
// La foto es Paginas/imagenes/portada.jpg: reemplazala por otra con el mismo nombre para cambiarla.
export default function PortadaSection() {
  const foto = resolverImagen('Paginas', 'imagenes/portada.jpg')
  return (
    <section className="portada" aria-label="Presentación">
      <div className="portada__inner">
        <div className="portada__texto">
          <Heading level={1} className="portada__titulo">
            Tu marca,<br />en tela.
          </Heading>
          <p className="portada__lead">
            Si no lo tenemos, lo diseñamos. Tote bags, sets materos, remeras y kits personalizados, por mayor y a pedido.
          </p>
          <div className="portada__botones">
            <Button to="/#categorias" color="dark" size="lg">Quiero para mi empresa</Button>
            <Button to="/#productos" color="white" size="lg">Quiero para mí o regalar</Button>
          </div>
          <p className="probador-link"><Link to="/probador">Usá nuestro probador acá</Link></p>
        </div>
        <div className="portada__foto">
          {foto && <Image src={foto} alt="Bolso playero y set matero sobre la arena de la playa" />}
        </div>
      </div>
    </section>
  )
}
