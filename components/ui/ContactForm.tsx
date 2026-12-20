'use client'

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react'
import { Icon } from '@iconify/react'

// Web3Forms access keys are public by design; they only allow sending to the
// inbox registered with the key.
const WEB3FORMS_KEY = '0f9c1a30-2be7-4f0e-a234-1920f2756864'
const MIN_MESSAGE_LENGTH = 20
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type FieldName = 'name' | 'email' | 'subject' | 'message'
type FormValues = Record<FieldName, string>
type FieldErrors = Partial<Record<FieldName, string>>
type Status = 'idle' | 'sending' | 'error' | 'sent'

const FIELD_ORDER: FieldName[] = ['name', 'email', 'subject', 'message']
const EMPTY_VALUES: FormValues = { name: '', email: '', subject: '', message: '' }

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Please enter your name.'
  if (!email) errors.email = 'Please enter your email.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email, like you@company.com.'
  if (!subject) errors.subject = 'Please add a subject.'
  if (!message) errors.message = 'Please tell me a little about your project.'
  else if (message.length < MIN_MESSAGE_LENGTH)
    errors.message = `Please write at least ${MIN_MESSAGE_LENGTH} characters so I understand what you need.`

  return errors
}

interface FieldProps {
  id: string
  label: string
  error?: string
  children: ReactNode
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
        <span className="required-mark" aria-hidden="true">
          *
        </span>
      </label>
      {children}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          <Icon icon="bi:exclamation-circle" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

interface ContactFormProps {
  fallbackEmail?: string
}

export default function ContactForm({ fallbackEmail }: ContactFormProps) {
  const uid = useId()
  const ids: Record<FieldName, string> = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    subject: `${uid}-subject`,
    message: `${uid}-message`,
  }

  const [mounted, setMounted] = useState(false)
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES)
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [botcheck, setBotcheck] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null)

  const fieldRefs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>>({})
  const successHeadingRef = useRef<HTMLHeadingElement>(null)
  const focusNameAfterReset = useRef(false)

  // Only render the form on the client: browser extensions (password managers,
  // autofill) add attributes to form fields and cause hydration mismatches.
  useEffect(() => {
    setMounted(true)
  }, [])

  // Service cards dispatch this event to pre-fill the subject. If the thank-you
  // message is showing, bring the form back, or the new subject stays hidden.
  useEffect(() => {
    const handler = (e: Event) => {
      const subject = (e as CustomEvent<{ subject: string }>).detail.subject
      if (!subject) return
      setValues((prev) => ({ ...prev, subject }))
      if (status === 'sent') {
        setSentTo(null)
        setBotcheck(false)
        setStatus('idle')
      }
    }
    window.addEventListener('service-inquiry', handler)
    return () => window.removeEventListener('service-inquiry', handler)
  }, [status])

  // Move focus to the thank-you heading when it appears, and back to the
  // Name field after "Send another message".
  useEffect(() => {
    if (status === 'sent') {
      successHeadingRef.current?.focus()
    } else if (status === 'idle' && focusNameAfterReset.current) {
      focusNameAfterReset.current = false
      fieldRefs.current.name?.focus()
    }
  }, [status])

  const errors = validate(values)
  const visibleError = (field: FieldName) => (touched[field] ? errors[field] : undefined)
  const sending = status === 'sending'

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  // Leaving an empty field doesn't show "required" yet: that error would appear
  // right as someone clicks Send, push the button down, and make the click miss.
  // Empty fields are flagged on submit instead.
  const handleBlur = (field: FieldName) => () => {
    if (!values[field].trim()) return
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }))
  }

  const fieldProps = (field: FieldName) => {
    const error = visibleError(field)
    return {
      id: ids[field],
      name: field,
      value: values[field],
      onChange: handleChange,
      onBlur: handleBlur(field),
      required: true,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${ids[field]}-error` : undefined,
      className: 'form-control',
    }
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return

    const currentErrors = validate(values)
    const firstInvalid = FIELD_ORDER.find((field) => currentErrors[field])
    if (firstInvalid) {
      setTouched({ name: true, email: true, subject: true, message: true })
      fieldRefs.current[firstInvalid]?.focus()
      return
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    }

    // Honeypot ticked: almost certainly a bot. Pretend it worked, send nothing.
    if (botcheck) {
      setSentTo({ name: payload.name, email: payload.email })
      setStatus('sent')
      return
    }

    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'Casey Sinoy Portfolio',
          subject: `New Contact: ${payload.subject}`,
          replyto: payload.email,
          name: payload.name,
          email: payload.email,
          message: payload.message,
          botcheck: false,
        }),
      })

      const data: { success?: boolean; message?: string } | null = await response
        .json()
        .catch(() => null)

      if (response.ok && data?.success) {
        setSentTo({ name: payload.name, email: payload.email })
        setValues(EMPTY_VALUES)
        setTouched({})
        setStatus('sent')
      } else {
        setErrorMessage(data?.message || 'Your message could not be sent. Please try again.')
        setStatus('error')
      }
    } catch {
      setErrorMessage("Couldn't reach the server. Check your connection and try again.")
      setStatus('error')
    }
  }

  const resetForm = () => {
    focusNameAfterReset.current = true
    setSentTo(null)
    setBotcheck(false)
    setStatus('idle')
  }

  // Placeholder during SSR and the first client render (see `mounted` above).
  if (!mounted) {
    return (
      <div className="contact-form-skeleton" aria-hidden="true">
        <div className="row gx-3 gy-4">
          {(['Your Name', 'Your Email'] as const).map((label) => (
            <div className="col-md-6" key={label}>
              <div className="form-label">{label}</div>
              <div className="form-control skeleton-input" />
            </div>
          ))}
          <div className="col-12">
            <div className="form-label">Subject</div>
            <div className="form-control skeleton-input" />
          </div>
          <div className="col-12">
            <div className="form-label">Your Message</div>
            <div className="form-control skeleton-textarea" />
          </div>
          <div className="col-12">
            <div className="px-btn w-100">Send Message</div>
          </div>
        </div>
      </div>
    )
  }

  if (status === 'sent' && sentTo) {
    const firstName = sentTo.name.split(/\s+/)[0]
    return (
      <div className="contact-success" role="status">
        <Icon icon="bi:check-circle-fill" className="contact-success-icon" aria-hidden="true" />
        <h6 ref={successHeadingRef} tabIndex={-1}>
          Thanks, {firstName}! Your message is on its way.
        </h6>
        <p>
          I&apos;ll reply to <strong>{sentTo.email}</strong> within 24 hours (PHT, UTC+8).
        </p>
        <p className="contact-success-next">
          What happens next: I&apos;ll read through your project and reply with questions or a
          rough plan. If it helps, we can set up a quick call.
        </p>
        <button type="button" className="px-btn px-btn-secondary" onClick={resetForm}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form id="contact-form" onSubmit={onSubmit} noValidate>
      {/* Honeypot: hidden from people, but bots tend to fill every field. */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={`${uid}-botcheck`}>Leave this unchecked</label>
        <input
          id={`${uid}-botcheck`}
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
        />
      </div>

      <div className="row gx-3 gy-4">
        <div className="col-md-6">
          <Field id={ids.name} label="Your Name" error={visibleError('name')}>
            <input
              {...fieldProps('name')}
              ref={(el) => {
                fieldRefs.current.name = el
              }}
              type="text"
              placeholder="Juan Dela Cruz"
              autoComplete="name"
              maxLength={100}
            />
          </Field>
        </div>
        <div className="col-md-6">
          <Field id={ids.email} label="Your Email" error={visibleError('email')}>
            <input
              {...fieldProps('email')}
              ref={(el) => {
                fieldRefs.current.email = el
              }}
              type="email"
              inputMode="email"
              placeholder="you@company.com"
              autoComplete="email"
              maxLength={254}
            />
          </Field>
        </div>
        <div className="col-12">
          <Field id={ids.subject} label="Subject" error={visibleError('subject')}>
            <input
              {...fieldProps('subject')}
              ref={(el) => {
                fieldRefs.current.subject = el
              }}
              type="text"
              placeholder="e.g. New website for my clinic"
              autoComplete="off"
              maxLength={150}
            />
          </Field>
        </div>
        <div className="col-12">
          <Field id={ids.message} label="Your Message" error={visibleError('message')}>
            <textarea
              {...fieldProps('message')}
              ref={(el) => {
                fieldRefs.current.message = el
              }}
              placeholder="Tell me about your project, goals and timeline…"
              rows={4}
              maxLength={5000}
            />
          </Field>
        </div>

        {status === 'error' && (
          <div className="col-12">
            <div className="form-alert is-error" role="alert">
              <Icon icon="bi:exclamation-triangle-fill" aria-hidden="true" />
              <span>
                {errorMessage}
                {fallbackEmail && (
                  <>
                    {' '}
                    You can also email me directly at{' '}
                    <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
                  </>
                )}
              </span>
            </div>
          </div>
        )}

        <div className="col-12">
          <button className="px-btn w-100" type="submit" disabled={sending} aria-busy={sending}>
            {sending && <span className="btn-spinner" aria-hidden="true" />}
            {sending ? 'Sending…' : 'Send Message'}
          </button>
        </div>
      </div>
    </form>
  )
}
