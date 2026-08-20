import valentina from '../../assets/images/testimonio-1.jpg'
import andres from '../../assets/images/testimonio-2.jpg'
import hana from '../../assets/images/testimonio-3.jpg'
import { testimonials } from '../../data/content'

const portraits = { valentina, andres, hana }

export default function Testimonials() {
  return (
    <section className="section section--ink" id="testimonios" aria-labelledby="testimonios-title">
      <div className="container">
        <header className="section__intro">
          <p className="eyebrow">Casos de éxito</p>
          <h2 id="testimonios-title">Historias reales de quien cuestionó el mapa</h2>
          <p>
            Reseñas ilustrativas para este proyecto académico. El tono es el que buscamos: agencia
            de la persona, no milagros de la IA.
          </p>
        </header>
        <ul className="card-grid card-grid--3">
          {testimonials.map((item) => (
            <li key={item.id} className="quote-card">
              <blockquote>
                <p>“{item.quote}”</p>
              </blockquote>
              <figure className="quote-card__person">
                <img
                  src={portraits[item.image]}
                  alt={`Retrato de ${item.name}`}
                  width="72"
                  height="72"
                  loading="lazy"
                />
                <figcaption>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
