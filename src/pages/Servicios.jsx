import PageHero from '../components/sections/PageHero'
import Services from '../components/sections/Services'

const steps = [
  {
    n: '01',
    title: 'Contexto, no un test de 40 preguntas',
    text: 'Subes tu trayectoria (o la dictas). Norte pide solo lo necesario para no adivinar.',
  },
  {
    n: '02',
    title: 'Mapa con confianza visible',
    text: 'Hasta tres rutas, cada una con evidencia, brechas y un porcentaje que puedes no creer.',
  },
  {
    n: '03',
    title: 'Tú editas el plan',
    text: 'Aceptas, ajustas o tiras una ruta. El copilot actualiza el siguiente paso, no tu identidad.',
  },
  {
    n: '04',
    title: 'Humano cuando hace falta',
    text: 'Si la confianza es baja, te ofrecemos un mentor. La IA no finge certeza.',
  },
]

export default function Servicios() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Herramientas para decidir, no para automatizarte."
        lead="Cada servicio de Norte está acotado a una decisión de carrera. El objetivo no es reemplazar tu criterio: es reducir el ruido y dejar rastros de por qué se sugirió algo."
      />
      <Services />
      <section className="section section--sand" aria-labelledby="proceso-title">
        <div className="container">
          <header className="section__intro">
            <p className="eyebrow">Proceso</p>
            <h2 id="proceso-title">Cómo se usa Norte en cuatro tiempos</h2>
          </header>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.n} className="steps__item">
                <span>{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
