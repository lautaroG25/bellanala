import Logo from '../atoms/Logo.jsx'
import NavBar from './NavBar.jsx'

export default function Header() {
  return (
    <header className="header">
      <Logo />
      <NavBar />
    </header>
  )
}
