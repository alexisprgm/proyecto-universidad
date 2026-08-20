/**
 * Set de íconos SVG originales (stroke, 24x24).
 * Reciben title para lectores de pantalla cuando se usan de forma independiente.
 */
const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export function IconCompass(props) {
  return (
    <svg {...svgProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m14.5 9.5-1.2 4.8-4.8 1.2 1.2-4.8z" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconRoute(props) {
  return (
    <svg {...svgProps} {...props}>
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="18" r="2.2" />
      <path d="M8 6h5a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h7" />
    </svg>
  )
}

export function IconMic(props) {
  return (
    <svg {...svgProps} {...props}>
      <rect x="9" y="3.5" width="6" height="10" rx="3" />
      <path d="M6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5M9 20.5h6" />
    </svg>
  )
}

export function IconUsers(props) {
  return (
    <svg {...svgProps} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M16 19a4.6 4.6 0 0 1 4.5-4.4" />
    </svg>
  )
}

export function IconEye(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
      <circle cx="12" cy="12" r="2.4" />
    </svg>
  )
}

export function IconShield(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M12 3.5 5 6.5v5.2c0 4.2 2.8 7.2 7 8.8 4.2-1.6 7-4.6 7-8.8V6.5z" />
      <path d="m9 12 2 2 4-4.5" />
    </svg>
  )
}

export function IconGauge(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M5 16a7 7 0 1 1 14 0" />
      <path d="m12 16 3.5-5" />
      <path d="M5 16h14" />
    </svg>
  )
}

export function IconGlobe(props) {
  return (
    <svg {...svgProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  )
}

export function IconFocus(props) {
  return (
    <svg {...svgProps} {...props}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 5V3M12 21v-2M5 12H3M21 12h-2M7.2 7.2 5.8 5.8M18.2 18.2l-1.4-1.4M16.8 7.2l1.4-1.4M7.2 16.8 5.8 18.2" />
    </svg>
  )
}

export function IconLock(props) {
  return (
    <svg {...svgProps} {...props}>
      <rect x="5" y="11" width="14" height="9.5" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export function IconArrow(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconCheck(props) {
  return (
    <svg {...svgProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.2 2.6 2.6L16.2 9" />
    </svg>
  )
}

export function IconClose(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconMenu(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function IconMail(props) {
  return (
    <svg {...svgProps} {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function IconPin(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M12 21s6.5-6.2 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.8 6.5 11 6.5 11z" />
      <circle cx="12" cy="10" r="2.1" />
    </svg>
  )
}

export function IconPhone(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M7.5 3.8h3.2l1.2 3-2 1.4a12 12 0 0 0 5.9 5.9l1.4-2 3 1.2v3.2A1.7 1.7 0 0 1 18.6 18 15.2 15.2 0 0 1 6 5.4a1.7 1.7 0 0 1 1.5-1.6z" />
    </svg>
  )
}

export function IconLinkedIn(props) {
  return (
    <svg {...svgProps} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 11v5M8 8h.01M12 16v-3.2a1.8 1.8 0 1 1 3.6 0V16" />
    </svg>
  )
}

export function IconInstagram(props) {
  return (
    <svg {...svgProps} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="16.4" cy="7.6" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconYouTube(props) {
  return (
    <svg {...svgProps} {...props}>
      <rect x="3" y="7" width="18" height="10.5" rx="2.4" />
      <path d="m11 10.2 4 2.3-4 2.3z" fill="currentColor" stroke="none" />
    </svg>
  )
}

const iconMap = {
  compass: IconCompass,
  route: IconRoute,
  mic: IconMic,
  users: IconUsers,
  eye: IconEye,
  shield: IconShield,
  gauge: IconGauge,
  globe: IconGlobe,
  focus: IconFocus,
  lock: IconLock,
}

export function Icon({ name, className }) {
  const Cmp = iconMap[name]
  if (!Cmp) return null
  return <Cmp className={className} />
}
