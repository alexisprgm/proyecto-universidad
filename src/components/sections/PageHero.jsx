import { Link } from 'react-router-dom'

/** Encabezado interior para páginas de ruta (SPA). */
export default function PageHero({ eyebrow, title, lead, actions }) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {actions && (
          <div className="hero__actions">
            {actions.map((item) => (
              <Link key={item.to} to={item.to} className={item.className}>
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
