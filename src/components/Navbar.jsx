import { useEffect, useState } from 'react'
import Icon from './Icon'

const links = [
  ['Accueil', '#accueil'],
  ['À propos', '#apropos'],
  ['Services', '#services'],
  ['Réalisations', '#realisations'],
  ['Contact', '#contact'],
]

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Navigation principale">
      <div className="container navbar__inner">
        <a className="brand" href="#accueil" onClick={() => setOpen(false)} aria-label="AsosTech, accueil">
          <img className="brand__logo" src="/logo-at.png" alt="" />
          <span>Asos<span>Tech</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} size={23} />
        </button>
        <div id="primary-navigation" className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Activer le thème ${theme === 'light' ? 'sombre' : 'clair'}`}
            aria-pressed={theme === 'dark'}
            title={`Thème ${theme === 'light' ? 'sombre' : 'clair'}`}
          >
            <Icon name={theme === 'light' ? 'sun' : 'moon'} size={20} />
            <span className="theme-toggle__label">{theme === 'light' ? 'Mode sombre' : 'Mode clair'}</span>
          </button>
          <a className="btn btn-primary navbar__cta" href="#contact" onClick={() => setOpen(false)}>
            Demander un devis
          </a>
        </div>
      </div>
    </nav>
  )
}
