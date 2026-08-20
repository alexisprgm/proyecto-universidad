import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container section__intro">
        <p className="eyebrow">404</p>
        <h1>Esta ruta no está en el mapa.</h1>
        <p>La página no existe o cambió de dirección. Vuelve al inicio o escríbenos.</p>
        <div className="hero__actions">
          <Link to="/" className="btn btn--primary">
            Ir al inicio
          </Link>
          <Link to="/contacto" className="btn btn--ghost">
            Contacto
          </Link>
        </div>
      </div>
    </section>
  )
}
