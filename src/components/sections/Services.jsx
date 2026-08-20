import { services } from '../../data/content'
import { Icon } from '../icons/Icons'

export default function Services({ compact = false }) {
  return (
    <section className="section" id="servicios" aria-labelledby="servicios-title">
      <div className="container">
        <header className="section__intro">
          <p className="eyebrow">Servicios</p>
          <h2 id="servicios-title">Un copilot, cuatro momentos de tu carrera</h2>
          <p>
            Norte no es un chatbot genérico. Cada módulo está pensado para una decisión concreta,
            con humanos en el circuito cuando la IA no alcanza.
          </p>
        </header>
        <ul className={`card-grid ${compact ? 'card-grid--2' : ''}`}>
          {services.map((item) => (
            <li key={item.id} className="info-card">
              <span className="info-card__icon" aria-hidden="true">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
