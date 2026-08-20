/**
 * Contenido centralizado de Norte.
 * Separar copy de los componentes facilita mantenimiento, revisión académica
 * y una eventual internacionalización.
 */

export const brand = {
  name: 'Norte',
  tagline: 'El rumbo lo eliges tú',
  email: 'hola@norte.app',
  phone: '+57 601 555 0148',
  address: 'Cra. 7 #71-21, Bogotá, Colombia',
  hours: 'Lunes a viernes, 8:00 a 18:00 COT',
}

export const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/beneficios', label: 'Beneficios' },
  { to: '/contacto', label: 'Contacto' },
]

export const services = [
  {
    id: 'mapa',
    title: 'Mapa de talento',
    text: 'Cruza tu experiencia, valores y mercado laboral. El resultado no es un puntaje: es un mapa que puedes inspeccionar.',
    icon: 'compass',
  },
  {
    id: 'rutas',
    title: 'Rutas profesionales',
    text: 'Hasta tres caminos posibles, cada uno con nivel de confianza, lagunas de skill y un plan de 90 días editable.',
    icon: 'route',
  },
  {
    id: 'ensayo',
    title: 'Ensayo de entrevistas',
    text: 'Simulacros con retroalimentación concreta. Nada se envía a un reclutador sin tu aprobación explícita.',
    icon: 'mic',
  },
  {
    id: 'mentores',
    title: 'Mentores humanos',
    text: 'Cuando la IA duda, te conecta con mentores reales. El copilot no sustituye el criterio de quien ya recorrió el camino.',
    icon: 'users',
  },
]

export const benefits = [
  {
    id: 'explicable',
    title: 'Siempre explica el porqué',
    text: 'Cada sugerencia muestra evidencia, supuestos y alternativas. Nada de “la IA lo decidió”.',
    icon: 'eye',
  },
  {
    id: 'control',
    title: 'Tú apruebas cada acción',
    text: 'Aceptar, editar o descartar. Norte no postula, no escribe a empresas y no comparte tu perfil en automático.',
    icon: 'shield',
  },
  {
    id: 'confianza',
    title: 'Indicador de confianza visible',
    text: 'Si el modelo no está seguro, lo dice. Una recomendación débil se marca como tal, no se disfraza de certeza.',
    icon: 'gauge',
  },
  {
    id: 'latam',
    title: 'Hecho para mercados en español',
    text: 'Salarios, títulos y culturas laborales de LatAm y España. No es un traductor de un producto pensado en otro idioma.',
    icon: 'globe',
  },
  {
    id: 'carga',
    title: 'Menos ruido, más siguiente paso',
    text: 'Una decisión a la vez. Diseñado para no saturar: tres opciones, no treinta pestañas de “insights”.',
    icon: 'focus',
  },
  {
    id: 'privacidad',
    title: 'Tus datos no son el producto',
    text: 'No vendemos perfiles. Puedes exportar o borrar tu historial. El modelo no entrena con tu historia laboral sin consentimiento.',
    icon: 'lock',
  },
]

export const aiPrinciples = [
  {
    title: 'Transparencia',
    text: 'Ves fuentes, supuestos y el nivel de confianza antes de decidir.',
  },
  {
    title: 'Control humano',
    text: 'La IA propone; la persona confirma. Siempre hay un “no, esto no”.',
  },
  {
    title: 'Carga cognitiva baja',
    text: 'Progresivo: primero el mapa, después el detalle. Sin dashboards infinitos.',
  },
  {
    title: 'Errores honestos',
    text: 'Si no hay datos suficientes, Norte lo admite y pide contexto o un mentor.',
  },
]

export const demoGoals = [
  {
    id: 'producto',
    label: 'Pasar a producto digital',
    routes: [
      {
        title: 'Associate Product Manager',
        confidence: 82,
        why: 'Tu experiencia coordinando equipos y tu portafolio de entregas se alinean con vacantes APM en fintech y edtech de la región.',
        gap: 'Completar un caso de discovery (entrevistas + oportunidad).',
      },
      {
        title: 'Product Operations',
        confidence: 74,
        why: 'Has documentado procesos y medido tiempos. Ese perfil es demandado en empresas que están profesionalizando producto.',
        gap: 'Certificar un framework ligero de OKR y un tablero de adopción.',
      },
      {
        title: 'Customer-led Product',
        confidence: 61,
        why: 'Hay señal, pero falta evidencia de investigación con usuarios. Norte no infla esta ruta.',
        gap: 'Tres entrevistas de problema y un one-pager de oportunidad.',
      },
    ],
  },
  {
    id: 'liderazgo',
    label: 'Dar el salto a jefatura',
    routes: [
      {
        title: 'Lead de equipo (5–8 personas)',
        confidence: 79,
        why: 'Ya haces mentoría informal y has cubierto ausencias de tu jefatura. El mercado valora ese puente.',
        gap: 'Un relato de conflicto resuelto y métricas de equipo, no solo individuales.',
      },
      {
        title: 'Player-coach híbrido',
        confidence: 71,
        why: 'En empresas medianas de LatAm este rol es más frecuente que el de manager puro.',
        gap: 'Negociar % de tiempo de IC vs. liderazgo en tu siguiente ciclo.',
      },
      {
        title: 'Gerencia de área',
        confidence: 48,
        why: 'Confianza baja: aún no hay evidencia de presupuesto, hiring o stakeholders C-level.',
        gap: 'Un proyecto con P&L o un mentor de dirección para mapear el hueco.',
      },
    ],
  },
  {
    id: 'remoto',
    label: 'Trabajar remoto desde LatAm',
    routes: [
      {
        title: 'Roles async-first (Europa / US remote)',
        confidence: 77,
        why: 'Tu inglés escrito y tu historial de entregas independientes encajan con equipos distribuidos.',
        gap: 'Portafolio con “working in public”: PRs, docs y grabaciones breves.',
      },
      {
        title: 'Remoto regional (LatAm-friendly)',
        confidence: 84,
        why: 'Alta demanda en empresas que ya pagan en USD/EUR con contratos locales. Encaje cultural alto.',
        gap: 'Actualizar pretensión salarial con bandas reales, no con promedios globales.',
      },
      {
        title: 'Freelance de especialidad',
        confidence: 58,
        why: 'Viable, pero inestable sin pipeline. Norte marca la incertidumbre en lugar de vender “libertad”.',
        gap: 'Tres cuentas ancla y una oferta empaquetada antes de dejar nómina.',
      },
    ],
  },
]

export const testimonials = [
  {
    id: 'valentina',
    name: 'Valentina Ruiz',
    role: 'Coordinadora de proyectos → APM',
    quote:
      'Lo que me retuvo no fue el “plan de carrera” genérico, sino ver por qué Norte descartaba rutas. Pude discutir el mapa con mi mentora y llegar a entrevistas con una historia coherente.',
    image: 'valentina',
  },
  {
    id: 'andres',
    name: 'Andrés Melo',
    role: 'Analista senior, Medellín',
    quote:
      'Otras herramientas me tiraban 40 cursos. Norte me dio tres caminos, uno con confianza baja, y me dijo qué evidencia faltaba. Eso me ahorró meses de ruido.',
    image: 'andres',
  },
  {
    id: 'hana',
    name: 'Hana Okada',
    role: 'Diseñadora, trabajo remoto',
    quote:
      'Me gustó que nada se enviara solo. Edité el pitch, rechacé una ruta de management y me quedé con la de especialidad. La IA propuso; yo firmé.',
    image: 'hana',
  },
]

export const comparison = [
  { aspect: 'Explica cada sugerencia', norte: true, others: false },
  { aspect: 'Muestra nivel de confianza', norte: true, others: false },
  { aspect: 'Tú apruebas antes de actuar', norte: true, others: false },
  { aspect: 'Admite cuando no sabe', norte: true, others: false },
  { aspect: 'Mentores humanos en el flujo', norte: true, others: false },
  { aspect: 'Enfoque LatAm / español nativo', norte: true, others: false },
]
