import PageHero from '../components/sections/PageHero'
import { brand } from '../data/content'

export default function Privacidad() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Política de privacidad"
        lead="Texto de ejemplo para el proyecto académico. Describe cómo trataríamos datos en un producto real."
      />
      <article className="section">
        <div className="container prose">
          <h2>Responsable</h2>
          <p>
            Norte (proyecto académico) con domicilio referencial en {brand.address}. Contacto:{' '}
            <a href={`mailto:${brand.email}`}>{brand.email}</a>.
          </p>
          <h2>Qué datos pedimos</h2>
          <p>
            En el formulario de contacto: nombre, correo y mensaje. En un producto en producción
            también se podrían tratar trayectoria laboral, preferencias y notas que tú escribas
            sobre las recomendaciones.
          </p>
          <h2>Para qué</h2>
          <ul>
            <li>Responder consultas y prestar orientación.</li>
            <li>Mejorar la claridad de las recomendaciones, nunca vender perfiles.</li>
            <li>Cumplir obligaciones legales aplicables.</li>
          </ul>
          <h2>IA y datos</h2>
          <p>
            Las recomendaciones de la demo se calculan en el cliente y no se almacenan. En un
            entorno real, el entrenamiento con historias laborales requeriría consentimiento
            explícito, separado del uso del servicio.
          </p>
          <h2>Tus derechos</h2>
          <p>
            Acceso, rectificación, supresión, oposición y portabilidad, según la normativa
            aplicable. Para ejercerlos: {brand.email}.
          </p>
          <p>Última actualización: 20 de agosto de 2026.</p>
        </div>
      </article>
    </>
  )
}
