import { useEffect, useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navItems } from '../../data/content'
import { IconClose, IconMenu } from '../icons/Icons'
import Logo from '../ui/Logo'

/**
 * Encabezado sticky con navegación SPA.
 * Sobre el hero es translúcido; al hacer scroll se vuelve sólido.
 * En móvil usa un panel a pantalla completa, cerrable con Escape.
 */
export default function Header() {
  const [menuPath, setMenuPath] = useState(null)
  const [elevated, setElevated] = useState(() => window.scrollY > 12)
  const menuId = useId()
  const location = useLocation()
  const overHero = location.pathname === '/'
  const open = menuPath === location.pathname

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuPath(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setMenuPath(null)

  return (
    <header
      className={`site-header ${elevated || !overHero ? 'is-solid' : ''} ${overHero ? 'is-over-hero' : ''} ${open ? 'is-menu-open' : ''}`}
    >
      <div className="container site-header__inner">
        <Logo onNavigate={close} />

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setMenuPath(open ? null : location.pathname)}
        >
          {open ? <IconClose /> : <IconMenu />}
          <span className="visually-hidden">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>

        <nav id={menuId} className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Principal">
          <ul className="site-nav__list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}
                  onClick={close}
                  end={item.to === '/'}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <NavLink to="/contacto" className="btn btn--primary site-nav__cta" onClick={close}>
            Empieza ahora
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
