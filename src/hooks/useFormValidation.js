import { useMemo, useState } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i

/**
 * Validación de formulario de contacto.
 * Devuelve errores por campo, un resumen accesible y el estado de envío.
 */
export function useFormValidation(initialValues) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')

  const validate = (nextValues = values) => {
    const nextErrors = {}

    if (!nextValues.nombre.trim()) {
      nextErrors.nombre = 'Escribe tu nombre.'
    } else if (nextValues.nombre.trim().length < 2) {
      nextErrors.nombre = 'El nombre debe tener al menos 2 caracteres.'
    }

    if (!nextValues.email.trim()) {
      nextErrors.email = 'Escribe tu correo electrónico.'
    } else if (!EMAIL_PATTERN.test(nextValues.email.trim())) {
      nextErrors.email = 'El formato del correo no es válido. Ejemplo: tucorreo@dominio.com'
    }

    if (!nextValues.mensaje.trim()) {
      nextErrors.mensaje = 'Cuéntanos en qué te podemos orientar.'
    } else if (nextValues.mensaje.trim().length < 10) {
      nextErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres.'
    }

    return nextErrors
  }

  const onChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    if (touched[name] || status === 'error') {
      setErrors(validate(nextValues))
    }
  }

  const onBlur = (event) => {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors(validate())
  }

  const summary = useMemo(() => Object.values(errors).filter(Boolean), [errors])

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setTouched({ nombre: true, email: true, mensaje: true })
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      return
    }

    setStatus('success')
    setValues(initialValues)
    setTouched({})
    setErrors({})
  }

  const resetStatus = () => setStatus('idle')

  return {
    values,
    errors,
    touched,
    status,
    summary,
    onChange,
    onBlur,
    onSubmit,
    resetStatus,
  }
}
