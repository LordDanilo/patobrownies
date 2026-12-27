import { useRef, useState, type FormEvent } from 'react';
import { images } from '../../data/media.data';
import { suggestionAreas, suggestionRequestTypes } from '../../data/site.data';
import { suggestionsService, type SuggestionStorage } from '../../services/suggestions';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './Suggestions.css';

interface FormValues {
  name: string;
  email: string;
  requestType: string;
  area: string;
  topic: string;
  comment: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = { name: '', email: '', requestType: '', area: '', topic: '', comment: '' };

const LIMITS = { name: 80, email: 120, topic: 120, comment: 1000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const topic = values.topic.trim();
  const email = values.email.trim();

  if (!values.requestType) errors.requestType = 'Elige qué tipo de actividad te gustaría.';
  if (!values.area) errors.area = 'Elige un área de interés.';
  if (!topic) errors.topic = 'Cuéntanos qué te gustaría aprender.';
  else if (topic.length < 3) errors.topic = 'Escribe al menos 3 caracteres.';
  if (email && !EMAIL_RE.test(email)) errors.email = 'Revisa el formato del correo (ejemplo: nombre@correo.com).';
  return errors;
}

/** Orden en el que se enfoca el primer campo con error. */
const FIELD_ORDER: (keyof FormValues)[] = ['name', 'email', 'requestType', 'area', 'topic', 'comment'];

export function Suggestions() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [submittedTo, setSubmittedTo] = useState<SuggestionStorage | null>(null);
  const [submitError, setSubmitError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const isLocalMode = suggestionsService.storage === 'local';

  const update = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const found = validate(values);
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('sending');
    setSubmitError('');
    try {
      await suggestionsService.submit({
        name: values.name.trim() || null,
        email: values.email.trim() || null,
        requestType: values.requestType,
        area: values.area,
        topic: values.topic.trim(),
        comment: values.comment.trim() || null,
        createdAt: new Date().toISOString(),
        source: 'patobrownies-landing',
      });
      setSubmittedTo(suggestionsService.storage);
      setStatus('idle');
      requestAnimationFrame(() => successRef.current?.focus());
    } catch (err) {
      setStatus('error');
      setSubmitError(err instanceof Error ? err.message : 'Ocurrió un error inesperado.');
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setAttempted(false);
    setSubmittedTo(null);
    setStatus('idle');
  };

  const errorId = (field: keyof FormValues) => (errors[field] ? `${field}-error` : undefined);

  return (
    <section id="comunidad" className="section section--alt" aria-labelledby="suggestions-title">
      <div className="container">
        <SectionHeader
          id="suggestions-title"
          eyebrow="Buzón de la comunidad"
          title={
            <>
              ¿Qué te gustaría <span className="gradient-text">aprender con nosotros</span>?
            </>
          }
          description="Queremos construir una comunidad que aprenda sobre lo que realmente le interesa. Cuéntanos qué cursos o talleres te gustaría que organicemos."
        />

        <div className="suggest-layout">
          <figure className="suggest-poster" data-reveal>
            <img
              src={images.cursos}
              alt="Póster: ¿Qué cursos quieres que dictemos? Desarrollo Web, Seguridad Informática, QA, IA para Dev, Cloud y DevOps u otro. ¡Cuéntanos tu preferencia!"
              width={720}
              height={788}
              loading="lazy"
              decoding="async"
            />
            <figcaption>¿Qué cursos quieres que dictemos?</figcaption>
          </figure>

          <div className="suggest-card" data-reveal>
            {submittedTo ? (
              <div className="suggest-success" ref={successRef} tabIndex={-1} role="status">
                <span className="suggest-success__icon">
                  <Icon name="check" size={36} />
                </span>
                <h3>¡Gracias por tu sugerencia! Nos ayuda a construir una mejor comunidad. 🦄</h3>
                {submittedTo === 'local' && (
                  <p className="suggest-note">
                    <Icon name="info" size={18} />
                    <span>
                      Modo de desarrollo: tu sugerencia se guardó <strong>solo en este navegador</strong>. Todavía no hay un
                      servidor conectado, así que el equipo aún no puede verla.
                    </span>
                  </p>
                )}
                <button type="button" className="btn btn--ghost" onClick={reset}>
                  Enviar otra sugerencia
                </button>
              </div>
            ) : (
              <form ref={formRef} className="suggest-form" onSubmit={handleSubmit} noValidate>
                {isLocalMode && (
                  <p className="suggest-note suggest-note--dev">
                    <Icon name="info" size={18} />
                    <span>
                      <strong>Modo local de desarrollo:</strong> aún no hay un backend conectado. Las sugerencias se
                      guardan solo en este navegador.
                    </span>
                  </p>
                )}

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="sg-name">
                      Nombre <span className="field__optional">(opcional)</span>
                    </label>
                    <input
                      id="sg-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={LIMITS.name}
                      value={values.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="¿Cómo te llamas?"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="sg-email">
                      Correo electrónico <span className="field__optional">(opcional)</span>
                    </label>
                    <input
                      id="sg-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={LIMITS.email}
                      value={values.email}
                      onChange={(e) => update('email', e.target.value)}
                      aria-invalid={!!errors.email}
                      aria-describedby={errorId('email')}
                      placeholder="tu@correo.com"
                    />
                    <FieldError id="email-error" message={errors.email} />
                  </div>
                </div>

                <ChoiceGroup
                  name="requestType"
                  legend="Tipo de solicitud"
                  options={suggestionRequestTypes}
                  value={values.requestType}
                  error={errors.requestType}
                  onChange={(v) => update('requestType', v)}
                />

                <ChoiceGroup
                  name="area"
                  legend="Área de interés"
                  options={suggestionAreas}
                  value={values.area}
                  error={errors.area}
                  onChange={(v) => update('area', v)}
                />

                <div className="field">
                  <label htmlFor="sg-topic">
                    ¿Qué curso o tema te gustaría aprender? <span className="field__required">*</span>
                  </label>
                  <input
                    id="sg-topic"
                    name="topic"
                    type="text"
                    maxLength={LIMITS.topic}
                    required
                    value={values.topic}
                    onChange={(e) => update('topic', e.target.value)}
                    aria-invalid={!!errors.topic}
                    aria-describedby={errorId('topic')}
                    placeholder="Ej.: Testing de APIs con Postman, Pentesting básico…"
                  />
                  <FieldError id="topic-error" message={errors.topic} />
                </div>

                <div className="field">
                  <label htmlFor="sg-comment">
                    Descripción o comentario adicional <span className="field__optional">(opcional)</span>
                  </label>
                  <textarea
                    id="sg-comment"
                    name="comment"
                    rows={4}
                    maxLength={LIMITS.comment}
                    value={values.comment}
                    onChange={(e) => update('comment', e.target.value)}
                    aria-describedby="comment-count"
                    placeholder="Cuéntanos más: nivel, formato, horario que te acomoda…"
                  />
                  <span id="comment-count" className="field__count">
                    {values.comment.length}/{LIMITS.comment}
                  </span>
                </div>

                {status === 'error' && (
                  <p className="form-alert" role="alert">
                    <Icon name="alert" size={18} />
                    No pudimos enviar tu sugerencia. {submitError} Inténtalo de nuevo en unos minutos.
                  </p>
                )}

                <div className="suggest-form__footer">
                  <p className="field__hint">
                    Los campos con <span className="field__required">*</span> y las opciones de tipo y área son necesarios.
                  </p>
                  <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
                    <span>{status === 'sending' ? 'Enviando…' : 'Enviar sugerencia'}</span>
                    <Icon name="send" size={18} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="field__error">
      <Icon name="alert" size={16} />
      {message}
    </p>
  );
}

interface ChoiceGroupProps {
  name: 'requestType' | 'area';
  legend: string;
  options: readonly string[];
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

function ChoiceGroup({ name, legend, options, value, error, onChange }: ChoiceGroupProps) {
  const errId = `${name}-error`;
  return (
    <fieldset className="choice-group" aria-invalid={!!error} aria-describedby={error ? errId : undefined}>
      <legend>
        {legend} <span className="field__required">*</span>
      </legend>
      <div className="choice-group__options">
        {options.map((option) => (
          <label key={option} className="choice">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <FieldError id={errId} message={error} />
    </fieldset>
  );
}
