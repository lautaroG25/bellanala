import HeroSplit from '../components/organisms/HeroSplit.jsx'
import ProductsSection from '../components/organisms/ProductsSection.jsx'
import FactorySection from '../components/organisms/FactorySection.jsx'
import AboutSection from '../components/organisms/AboutSection.jsx'
import { useTitulo } from '../hooks/useTitulo.js'

export default function HomePage() {
  useTitulo('')
  return (
    <>
      <HeroSplit />
      <ProductsSection />
      <FactorySection />
      <AboutSection />
    </>
  )
}
