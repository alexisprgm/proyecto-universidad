import { benefits } from '../../data/content'
import { Icon } from '../icons/Icons'

export default function Benefits() {
  return (
    <section className="section section--sand" id="beneficios" aria-labelledby="beneficios-title">
      <div className="container">
        <header className="section__intro">
          <p className="eyebrow">Beneficios</p>
          <h2 id="beneficios-title">Diseñado con principios de AI-UX, no con magia</h2>
          <p>
            La inteligencia artificial es útil cuando se puede inspeccionar, corregir y rechazar.
            Esa es la diferencia de Norte frente a un asistente opaco.
          </p>
        </header>
        <ul className="card-grid card-grid--3">
          {benefits.map((item) => (
            <li key={item.id} className="info-card info-card--flat">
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
