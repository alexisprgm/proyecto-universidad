import { Link } from 'react-router-dom'
import { brand } from '../../data/content'
import {
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconPin,
  IconYouTube,
} from '../icons/Icons'
import Logo from '../ui/Logo'

const social = [
  { href: 'https://www.linkedin.com', label: 'LinkedIn de Norte', icon: IconLinkedIn },
  { href: 'https://www.instagram.com', label: 'Instagram de Norte', icon: IconInstagram },
  { href: 'https://www.youtube.com', label: 'YouTube de Norte', icon: IconYouTube },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo />
          <p>
            Copiloto de orientación profesional. La inteligencia artificial propone rutas;
            tú decides el rumbo.
          </p>
        </div>

        <div>
          <h2 className="site-footer__title">Explora</h2>
          <ul className="site-footer__links">
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <Link to="/servicios">Servicios</Link>
            </li>
            <li>
              <Link to="/beneficios">Beneficios</Link>
            </li>
            <li>
              <Link to="/contacto">Contacto</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="site-footer__title">Legal</h2>
          <ul className="site-footer__links">
            <li>
              <Link to="/privacidad">Política de privacidad</Link>
            </li>
            <li>
              <Link to="/aviso-legal">Aviso legal</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="site-footer__title">Contacto</h2>
          <ul className="site-footer__contact">
            <li>
              <IconMail />
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </li>
            <li>
              <IconPhone />
              <a href="tel:+576015550148">{brand.phone}</a>
            </li>
            <li>
              <IconPin />
              <span>{brand.address}</span>
            </li>
          </ul>
          <div className="social">
            {social.map(({ href, label, icon: SocialIcon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <SocialIcon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container site-footer__base">
        <p>© {new Date().getFullYear()} Norte. Proyecto académico original. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
