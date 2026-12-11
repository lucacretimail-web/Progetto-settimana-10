import { Link } from 'react-router'
import { APP_NAME } from '../data/app.js'
import './Header.css'
import Logo from './Logo.jsx'
import SearchBar from './SearchBar.jsx'
import ThemeToggle from './ThemeToggle.jsx'

// Header: il logo, sullo sfondo, come link alla home (il nome lo legge aria-label), la ricerca e la modalità notte, uguali in ogni vista
export default function Header() {
  return (
    <header className="site-header container">
      <Link to="/" className="site-header__brand" aria-label={APP_NAME}>
        <Logo />
      </Link>
      <SearchBar />
      <ThemeToggle />
    </header>
  )
}
