import PortadaSection from '../components/organisms/PortadaSection.jsx'
import HeroSplit from '../components/organisms/HeroSplit.jsx'
import ProductsSection from '../components/organisms/ProductsSection.jsx'
import CategoriesSection from '../components/organisms/CategoriesSection.jsx'
import FactorySection from '../components/organisms/FactorySection.jsx'
import MarcasSection from '../components/organisms/MarcasSection.jsx'
import AboutSection from '../components/organisms/AboutSection.jsx'
import { useTitulo } from '../hooks/useTitulo.js'

export default function HomePage() {
  useTitulo('')
  return (
    <>
      <PortadaSection />
      <HeroSplit />
      <ProductsSection />
      <CategoriesSection />
      <FactorySection />
      <MarcasSection />
      <AboutSection />
    </>
  )
}
