import { IconCheck, IconClose } from '../components/icons/Icons'
import Benefits from '../components/sections/Benefits'
import PageHero from '../components/sections/PageHero'
import { comparison } from '../data/content'

export default function Beneficios() {
  return (
    <>
      <PageHero
        eyebrow="Beneficios"
        title="La diferencia no es “más IA”. Es más agencia."
        lead="Comparado con asistentes opacos, Norte se evalúa por lo que te deja ver, corregir y rechazar. Eso es AI-UX aplicado a orientación profesional."
      />
      <Benefits />
      <section className="section" aria-labelledby="comparar-title">
        <div className="container">
          <header className="section__intro">
            <p className="eyebrow">Comparativa</p>
            <h2 id="comparar-title">Norte frente a un asistente genérico</h2>
          </header>
          <div className="table-wrap">
            <table className="compare">
              <caption className="visually-hidden">
                Comparación de principios de experiencia entre Norte y otras IAs genéricas
              </caption>
              <thead>
                <tr>
                  <th scope="col">Principio</th>
                  <th scope="col">Norte</th>
                  <th scope="col">IA genérica</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.aspect}>
                    <th scope="row">{row.aspect}</th>
                    <td className="is-yes">
                      <IconCheck />
                      <span className="visually-hidden">Sí</span>
                    </td>
                    <td className="is-no">
                      <IconClose />
                      <span className="visually-hidden">No</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
