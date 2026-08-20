import { useEffect, useId, useRef } from 'react'
import { useFormValidation } from '../../hooks/useFormValidation'
import { IconCheck } from '../icons/Icons'

const initialValues = { nombre: '', email: '', mensaje: '' }

/**
 * Formulario de contacto con validación en cliente.
 * Tras un envío válido muestra confirmación (demo académica, sin backend).
 */
export default function ContactForm() {
  const form = useFormValidation(initialValues)
  const alertRef = useRef(null)
  const successId = useId()
  const errorId = useId()

  useEffect(() => {
    if (form.status === 'error' || form.status === 'success') {
      alertRef.current?.focus()
    }
  }, [form.status])

  if (form.status === 'success') {
    return (
      <div
        className="form-success"
        ref={alertRef}
        tabIndex={-1}
        role="status"
        aria-labelledby={successId}
      >
        <IconCheck />
        <h3 id={successId}>Mensaje enviado</h3>
        <p>
          Recibimos tu consulta. En un producto real esto viajaría a un servidor; aquí se valida
          en el cliente y se confirma en pantalla. Te responderíamos en un día hábil.
        </p>
        <button type="button" className="btn btn--primary" onClick={form.resetStatus}>
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={form.onSubmit} noValidate>
      {form.status === 'error' && (
        <div
          className="form-alert"
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby={errorId}
        >
          <p id={errorId}>Hay {form.summary.length} {form.summary.length === 1 ? 'error' : 'errores'} en el formulario:</p>
          <ul>
            {form.summary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="field">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          value={form.values.nombre}
          onChange={form.onChange}
          onBlur={form.onBlur}
          aria-invalid={Boolean(form.touched.nombre && form.errors.nombre)}
          aria-describedby={form.errors.nombre && form.touched.nombre ? 'error-nombre' : undefined}
        />
        {form.touched.nombre && form.errors.nombre && (
          <p id="error-nombre" className="field__error">
            {form.errors.nombre}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={form.values.email}
          onChange={form.onChange}
          onBlur={form.onBlur}
          aria-invalid={Boolean(form.touched.email && form.errors.email)}
          aria-describedby={form.errors.email && form.touched.email ? 'error-email' : undefined}
        />
        {form.touched.email && form.errors.email && (
          <p id="error-email" className="field__error">
            {form.errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="mensaje">Mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          value={form.values.mensaje}
          onChange={form.onChange}
          onBlur={form.onBlur}
          aria-invalid={Boolean(form.touched.mensaje && form.errors.mensaje)}
          aria-describedby={form.errors.mensaje && form.touched.mensaje ? 'error-mensaje' : undefined}
        />
        {form.touched.mensaje && form.errors.mensaje && (
          <p id="error-mensaje" className="field__error">
            {form.errors.mensaje}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn--primary btn--lg">
        Enviar mensaje
      </button>
    </form>
  )
}
