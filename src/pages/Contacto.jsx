import { IconMail, IconPhone, IconPin } from '../components/icons/Icons'
import ContactForm from '../components/sections/ContactForm'
import PageHero from '../components/sections/PageHero'
import { brand } from '../data/content'

export default function Contacto() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Hablemos de tu próximo rumbo."
        lead="Déjanos un mensaje con tu contexto (rol actual, destino tentativo, ciudad). Respondemos en un día hábil."
      />
      <section className="section">
        <div className="container split">
          <div className="contact-aside">
            <h2>También por estos canales</h2>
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
                <span>
                  {brand.address}
                  <br />
                  {brand.hours}
                </span>
              </li>
            </ul>
            <p className="fine-print">
              El formulario se valida en el navegador (nombre, email y mensaje). No se envía a un
              servidor en esta demostración académica.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
