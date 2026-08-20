# Norte

Landing page original de **Norte**, un copiloto de orientación profesional con inteligencia artificial explicable. El rumbo lo elige la persona: la IA propone rutas, muestra el nivel de confianza y deja aceptar, editar o descartar cada sugerencia.

Proyecto académico (módulo 3, recuperatorio). No es un clon de Uber, Shopify, Airbnb, Slack ni de las demás referencias: se analizó su estructura de landing (hero, prueba social, beneficios, CTA) y se diseñó una marca, un relato y una interfaz propios.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
npm run preview
```

Requisitos: Node.js 18 o superior.

## Stack

- React 19 + Vite
- React Router (SPA)
- CSS propio con tokens de diseño (sin Bootstrap ni plantillas)
- Componentes reutilizables y contenido centralizado en `src/data/content.js`

## Arquitectura

```
src/
  components/
    icons/          Íconos SVG originales
    layout/         Header, Footer, Layout, skip-link
    sections/       Hero, Servicios, Beneficios, AI-UX, Testimonios, Formulario
    ui/             Logo
  data/             Copy y datos de la demo
  hooks/            Validación del formulario
  pages/            Rutas de la SPA
  styles/           Sistema visual
```

### Rutas

| Ruta | Página |
| --- | --- |
| `/` | Inicio (todas las secciones) |
| `/servicios` | Servicios y proceso |
| `/beneficios` | Beneficios y comparativa AI-UX |
| `/contacto` | Formulario y datos de contacto |
| `/privacidad` | Política de privacidad |
| `/aviso-legal` | Aviso legal |

## Requerimientos cubiertos

- Header con logotipo y navegación
- Hero con imagen de fondo, título, subtítulo y CTAs
- Tarjetas de servicios y beneficios con íconos
- Testimonios / casos de éxito
- Formulario (nombre, email, mensaje) con validación, errores y confirmación
- Footer con contacto, redes y enlaces legales
- Enrutamiento SPA
- Diseño responsive y accesible (skip-link, `aria`, foco visible, `prefers-reduced-motion`)

## AI-UX

La sección **Experiencia de usuario para IA** y la demo interactiva aplican:

1. Transparencia (el “por qué” de cada ruta)
2. Control humano (aceptar / editar / descartar)
3. Indicador de confianza visible
4. Honestidad cuando la confianza es baja (sugerencia de mentor)
5. Carga cognitiva baja (tres rutas, no un dashboard infinito)

La demo corre en el navegador; no envía datos a un servidor.

## Accesibilidad y rendimiento

- HTML semántico, etiquetas asociadas a campos, resúmenes de error con `role="alert"`
- Imagen del hero con `fetchPriority="high"`; retratos con `loading="lazy"`
- Animación Ken Burns desactivada si el usuario pide menos movimiento

## Créditos

Marca, textos, interfaz e íconos: originales de este proyecto. Las fotografías del hero y los testimonios se generaron para el prototipo.
