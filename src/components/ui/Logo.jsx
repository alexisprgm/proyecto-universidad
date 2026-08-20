import { Link } from 'react-router-dom'

/** Marca Norte: rosa de los vientos + wordmark. */
export default function Logo({ onNavigate }) {
  return (
    <Link to="/" className="logo" onClick={onNavigate} aria-label="Norte, ir al inicio">
      <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
        <rect width="40" height="40" rx="10" fill="currentColor" className="logo__plate" />
        <path
          d="M20 6.5 22.8 17.2 33.5 20 22.8 22.8 20 33.5 17.2 22.8 6.5 20 17.2 17.2Z"
          fill="#C46B3A"
        />
        <circle cx="20" cy="20" r="2.4" fill="#F4EFE6" />
      </svg>
      <span className="logo__word">
        Norte
        <span className="logo__dot">.</span>
      </span>
    </Link>
  )
}
