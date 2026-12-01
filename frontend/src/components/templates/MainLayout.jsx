import { Outlet } from 'react-router-dom'
import ScrollManager from '../atoms/ScrollManager.jsx'
import Header from '../organisms/Header.jsx'
import Footer from '../organisms/Footer.jsx'
import WhatsAppFloat from '../organisms/WhatsAppFloat.jsx'

export default function MainLayout() {
  return (
    <div className="app">
      <ScrollManager />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
