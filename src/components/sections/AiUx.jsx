import { useEffect, useId, useRef, useState } from 'react'
import { aiPrinciples, demoGoals } from '../../data/content'
import { IconCheck } from '../icons/Icons'

/**
 * Bloque AI-UX + demo interactiva.
 * El usuario elige un objetivo, ve rutas con confianza y puede aceptar, editar o descartar.
 */
export default function AiUx() {
  const [goalId, setGoalId] = useState(demoGoals[0].id)
  const [phase, setPhase] = useState('ready')
  const [decisions, setDecisions] = useState({})
  const [draft, setDraft] = useState(null)
  const labelId = useId()
  const draftRef = useRef(null)
  const timerRef = useRef(null)
  const goal = demoGoals.find((item) => item.id === goalId) ?? demoGoals[0]

  useEffect(() => {
    if (!draft) return undefined
    draftRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') setDraft(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [draft])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const run = () => {
    setPhase('thinking')
    setDecisions({})
    setDraft(null)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setPhase('done'), 700)
  }

  const decide = (title, action) => {
    if (action === 'edit') {
      setDraft({ title, text: '' })
      return
    }
    setDecisions((current) => ({ ...current, [title]: action }))
  }

  const saveDraft = (event) => {
    event.preventDefault()
    if (!draft) return
    setDecisions((current) => ({ ...current, [draft.title]: 'edit' }))
    setDraft(null)
  }

  return (
    <section className="section" id="demo" aria-labelledby="aiux-title">
      <div className="container aiux">
        <header className="section__intro">
          <p className="eyebrow">Experiencia de usuario para IA</p>
          <h2 id="aiux-title">Cómo se siente un copilot que no te arrebata el control</h2>
          <p>
            Estas reglas no son marketing: están en la interfaz. Prueba una recomendación y decide
            qué hacer con ella.
          </p>
        </header>

        <ol className="principle-grid">
          {aiPrinciples.map((item) => (
            <li key={item.title} className="principle">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>

        <div className="demo-panel">
          <div className="demo-panel__intro">
            <h3 id={labelId}>Prueba una recomendación</h3>
            <p>
              Elige un objetivo. Norte devolverá hasta tres rutas, cada una con confianza y un
              “por qué”. Nada de esto se guarda: es una simulación en tu navegador.
            </p>
            <fieldset className="goal-set" aria-labelledby={labelId}>
              <legend className="visually-hidden">Objetivo profesional</legend>
              {demoGoals.map((item) => (
                <label key={item.id} className={`goal-chip ${goalId === item.id ? 'is-on' : ''}`}>
                  <input
                    type="radio"
                    name="objetivo"
                    value={item.id}
                    checked={goalId === item.id}
                    onChange={() => {
                      setGoalId(item.id)
                      setPhase('ready')
                      setDecisions({})
                    }}
                  />
                  {item.label}
                </label>
              ))}
            </fieldset>
            <button type="button" className="btn btn--primary" onClick={run}>
              Generar rutas
            </button>
          </div>

          <div className="demo-panel__result" aria-live="polite">
            {phase === 'ready' && (
              <p className="demo-empty">Pulsa “Generar rutas” para ver el mapa. Tú decides después.</p>
            )}
            {phase === 'thinking' && (
              <p className="demo-empty">Norte está contrastando tu objetivo con señales del mercado…</p>
            )}
            {phase === 'done' && (
              <ul className="route-list">
                {goal.routes.map((route) => {
                  const decision = decisions[route.title]
                  return (
                    <li key={route.title} className={`route-card is-${decision || 'open'}`}>
                      <div className="route-card__head">
                        <h4>{route.title}</h4>
                        <span className={`confidence-badge ${route.confidence < 60 ? 'is-low' : ''}`}>
                          {route.confidence}% confianza
                        </span>
                      </div>
                      <div className="confidence__track" aria-hidden="true">
                        <span style={{ width: `${route.confidence}%` }} />
                      </div>
                      <p>
                        <strong>Por qué: </strong>
                        {route.why}
                      </p>
                      <p>
                        <strong>Brecha: </strong>
                        {route.gap}
                      </p>
                      {route.confidence < 60 && (
                        <p className="route-card__honest">
                          Norte no está seguro de esta ruta. Conviene un mentor humano antes de
                          invertir tiempo.
                        </p>
                      )}
                      {decision ? (
                        <p className="route-card__done">
                          <IconCheck />
                          {decision === 'accept' && 'Aceptaste esta ruta. Puedes cambiar de opinión.'}
                          {decision === 'reject' && 'Descartada. No volverá a sugerirse en esta sesión.'}
                          {decision === 'edit' && 'Guardaste una nota. La ruta queda como borrador tuyo.'}
                        </p>
                      ) : (
                        <div className="hero-card__actions">
                          <button type="button" className="chip chip--ok" onClick={() => decide(route.title, 'accept')}>
                            Aceptar
                          </button>
                          <button type="button" className="chip" onClick={() => decide(route.title, 'edit')}>
                            Editar
                          </button>
                          <button type="button" className="chip chip--warn" onClick={() => decide(route.title, 'reject')}>
                            Descartar
                          </button>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>

        {draft && (
          <div
            className="dialog-back"
            role="presentation"
            onClick={() => setDraft(null)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setDraft(null)
            }}
          >
            <form
              className="dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="draft-title"
              onSubmit={saveDraft}
              onClick={(event) => event.stopPropagation()}
            >
              <h3 id="draft-title">Editar ruta: {draft.title}</h3>
              <label htmlFor="draft-note">Tu ajuste (qué cambiarías de esta recomendación)</label>
              <textarea
                id="draft-note"
                ref={draftRef}
                required
                minLength={4}
                value={draft.text}
                onChange={(event) => setDraft({ ...draft, text: event.target.value })}
              />
              <div className="dialog__actions">
                <button type="button" className="btn btn--ghost" onClick={() => setDraft(null)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn--primary">
                  Guardar nota
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  )
}
