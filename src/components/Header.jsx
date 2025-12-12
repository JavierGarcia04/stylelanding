import { useState, useEffect } from 'react'
import './Header.css'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo">
          <img src="/logo.png" alt="StyleMatch" className="logo-img" />
          <span className="logo-text">StyleMatch</span>
        </a>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <a href="#features" className="nav-link" onClick={() => setMenuOpen(false)}>Funciones</a>
          <a href="#how-it-works" className="nav-link" onClick={() => setMenuOpen(false)}>Cómo Funciona</a>
          <a href="#testimonials" className="nav-link" onClick={() => setMenuOpen(false)}>Testimonios</a>
          <a href="#download" className="nav-link" onClick={() => setMenuOpen(false)}>Descargar</a>
        </nav>

        <div className="header-actions">
          <a href="#download" className="btn btn-primary btn-small">
            <span>Descargar App</span>
            <span className="btn-icon">↓</span>
          </a>
        </div>

        <button 
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header

