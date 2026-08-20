import { Link } from 'react-router-dom'
import heroBg from '../../assets/images/hero-bg.jpg'
import { IconArrow } from '../icons/Icons'

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <img
          src={heroBg}
          alt=""
          className="hero__image"
          width="1600"
          height="900"
          fetchPriority="high"
        />
        <div className="hero__veil" />
        <div className="hero__grain" />
      </div>

      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="eyebrow">Copiloto de carrera · IA explicable</p>
          <h1 id="hero-title">
            El próximo paso de tu carrera, con un mapa que puedes cuestionar.
          </h1>
          <p className="hero__lead">
            Norte propone rutas profesionales con evidencia y nivel de confianza. Tú aceptas,
            editas o descartas. Nada se envía, publica o postula sin tu permiso.
          </p>
          <div className="hero__actions">
            <Link to="/contacto" className="btn btn--primary btn--lg">
              Empieza ahora
              <IconArrow />
            </Link>
            <a href="#demo" className="btn btn--ghost btn--lg">
              Probar una recomendación
            </a>
          </div>
          <p className="hero__note">Sin tarjeta. Cancela cuando quieras. Tus datos no se venden.</p>
        </div>

        <aside className="hero-card" aria-label="Ejemplo de recomendación de Norte">
          <p className="hero-card__kicker">Recomendación en revisión</p>
          <h2>Associate Product Manager</h2>
          <div className="confidence">
            <div className="confidence__meta">
              <span>Confianza de Norte</span>
              <strong>82%</strong>
            </div>
            <div className="confidence__track" aria-hidden="true">
              <span style={{ width: '82%' }} />
            </div>
          </div>
          <p className="hero-card__why">
            <strong>Por qué:</strong> tu experiencia coordinando entregas se alinea con vacantes
            APM en fintech y edtech de la región.
          </p>
          <div className="hero-card__actions">
            <span className="chip chip--ok">Aceptar</span>
            <span className="chip">Editar</span>
            <span className="chip chip--warn">Descartar</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
