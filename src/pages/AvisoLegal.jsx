import PageHero from '../components/sections/PageHero'
import { brand } from '../data/content'

export default function AvisoLegal() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Aviso legal"
        lead="Condiciones de uso de esta landing académica. Norte es una marca ficticia creada para el módulo."
      />
      <article className="section">
        <div className="container prose">
          <h2>Objeto</h2>
          <p>
            Este sitio presenta una propuesta original de producto (copiloto de orientación
            profesional). No es una empresa constituida ni ofrece un servicio comercial real.
          </p>
          <h2>Propiedad intelectual</h2>
          <p>
            Textos, interfaz e ilustraciones del proyecto se diseñaron para esta entrega. Las
            fotografías de apoyo son recursos generados para el prototipo. No se copió el código
            ni la identidad visual de las páginas de referencia (Uber, Shopify, Airbnb, etc.).
          </p>
          <h2>Limitación</h2>
          <p>
            Las rutas de la demo son escenarios didácticos. No constituyen asesoría laboral,
            financiera ni educativa vinculante.
          </p>
          <h2>Contacto</h2>
          <p>
            <a href={`mailto:${brand.email}`}>{brand.email}</a> · {brand.phone}
          </p>
        </div>
      </article>
    </>
  )
}
