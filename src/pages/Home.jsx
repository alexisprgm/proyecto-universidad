import AiUx from '../components/sections/AiUx'
import Benefits from '../components/sections/Benefits'
import ContactForm from '../components/sections/ContactForm'
import Hero from '../components/sections/Hero'
import Services from '../components/sections/Services'
import Testimonials from '../components/sections/Testimonials'
import { brand } from '../data/content'

/** Página de inicio: hero, servicios, beneficios, demo AI-UX, testimonios y contacto. */
export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Benefits />
      <AiUx />
      <Testimonials />
      <section className="section section--cta" id="contacto" aria-labelledby="contacto-home-title">
        <div className="container split">
          <div>
            <p className="eyebrow">Contacto</p>
            <h2 id="contacto-home-title">Cuéntanos hacia dónde quieres ir</h2>
            <p>
              Escríbenos y te orientamos sobre el plan adecuado. También puedes escribir a{' '}
              <a href={`mailto:${brand.email}`}>{brand.email}</a>.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
