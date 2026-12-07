'use client'

import { useActionState, useEffect } from 'react'
import { useFormStatus } from 'react-dom'
import { IconMail } from '@tabler/icons-react'
import {
  sendContactEmail,
  type ContactCode,
  type ContactField,
  type ContactIssueKey,
} from '@/app/actions'
import { Kw, Punct, Str } from './code-text'
import { useLanguage } from './language-context'

const MESSAGE_KEYS: Record<Exclude<ContactCode, 'validation'>, string> = {
  success: 'contact.success',
  rateLimit: 'contact.error.rateLimit',
  send: 'contact.error.send',
  unexpected: 'contact.error.unexpected',
}

const ISSUE_KEYS: Record<ContactIssueKey, string> = {
  fields: 'contact.error.fields',
  email: 'contact.error.email',
  nameLength: 'contact.error.nameLength',
  messageLength: 'contact.error.messageLength',
}

const HTTP_STATUS: Record<ContactCode, string> = {
  success: '200 OK',
  validation: '422 Unprocessable Entity',
  rateLimit: '429 Too Many Requests',
  send: '500 Internal Server Error',
  unexpected: '500 Internal Server Error',
}

const fieldClass =
  'w-full rounded-lg border bg-background/50 px-4 py-3 text-foreground transition-colors duration-200 focus:outline-none focus:ring-2'
const fieldOk = 'border-outline hover:border-primary/40 focus:border-primary focus:ring-primary'
const fieldInvalid = 'border-orange-500/70 focus:border-orange-500 focus:ring-orange-500'

const STATUS_ID = 'contact-status'

function Field({
  jsonKey,
  htmlFor,
  label,
  children,
}: {
  jsonKey: string
  htmlFor: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
      <label htmlFor={htmlFor} className="sr-only">
        {label}
      </label>
      <span aria-hidden="true" className="font-mono text-sm text-muted-foreground sm:pt-3">
        <Str>{`"${jsonKey}"`}</Str>
        <Punct>:</Punct>
      </span>
      {children}
    </div>
  )
}

function SubmitButton() {
  const { pending } = useFormStatus()
  const { t } = useLanguage()

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary-darker px-6 py-3 text-white transition-colors duration-300 hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <>
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          {t('contact.sending')}
        </>
      ) : (
        <>
          <IconMail className="h-5 w-5" />
          {t('contact.send')}
        </>
      )}
    </button>
  )
}

export function ContactForm() {
  const [state, formAction] = useActionState(sendContactEmail, null)
  const { t } = useLanguage()

  const issues = state?.code === 'validation' ? (state.errors ?? []) : []
  const invalid = new Set<ContactField>(issues.map((issue) => issue.field))
  const issueKeys = [...new Set(issues.map((issue) => issue.key))]

  // Send the focus to the first invalid field, in form order
  useEffect(() => {
    if (state?.code !== 'validation') return
    const order: ContactField[] = ['name', 'email', 'message']
    const first = order.find((field) => state.errors?.some((issue) => issue.field === field))
    if (first) document.getElementById(first)?.focus()
  }, [state])

  const ariaFor = (field: ContactField) => ({
    'aria-invalid': invalid.has(field) || undefined,
    'aria-describedby': invalid.has(field) ? STATUS_ID : undefined,
  })
  const classFor = (field: ContactField) =>
    `${fieldClass} ${invalid.has(field) ? fieldInvalid : fieldOk}`

  const jsonBody = state
    ? state.success
      ? '{ "success": true }'
      : state.code === 'validation'
        ? `{ "success": false, "errors": [${[...invalid].map((field) => `"${field}"`).join(', ')}] }`
        : `{ "success": false, "error": "${state.code}" }`
    : ''

  return (
    // key remounts the form after a successful send, which clears the fields
    <form
      key={state?.success ? 'sent' : 'draft'}
      action={formAction}
      noValidate
      className="space-y-4"
    >
      {/* Honeypot field, hidden from users */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px"
      />

      <div
        aria-hidden="true"
        className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 font-mono text-xs text-muted-foreground"
      >
        <p>
          <Kw>POST</Kw> /api/contact
        </p>
        <p>
          Content-Type: <Str>application/json</Str>
        </p>
      </div>

      <div className="space-y-3">
        <p aria-hidden="true" className="font-mono text-sm text-muted-foreground">
          <Punct>{'{'}</Punct>
        </p>

        <div className="space-y-3 sm:pl-3">
          <Field jsonKey="name" htmlFor="name" label={t('contact.name')}>
            <input
              type="text"
              id="name"
              name="name"
              maxLength={100}
              autoComplete="name"
              defaultValue={state?.values?.name}
              className={classFor('name')}
              placeholder={t('contact.placeholder.name')}
              {...ariaFor('name')}
            />
          </Field>

          <Field jsonKey="email" htmlFor="email" label={t('contact.email')}>
            <input
              type="email"
              id="email"
              name="email"
              maxLength={100}
              autoComplete="email"
              defaultValue={state?.values?.email}
              className={classFor('email')}
              placeholder={t('contact.placeholder.email')}
              {...ariaFor('email')}
            />
          </Field>

          <Field jsonKey="message" htmlFor="message" label={t('contact.message')}>
            <textarea
              id="message"
              name="message"
              maxLength={1000}
              rows={5}
              defaultValue={state?.values?.message}
              className={`${classFor('message')} resize-none`}
              placeholder={t('contact.placeholder.message')}
              {...ariaFor('message')}
            />
          </Field>
        </div>

        <p aria-hidden="true" className="font-mono text-sm text-muted-foreground">
          <Punct>{'}'}</Punct>
        </p>
      </div>

      {state && (
        <div
          id={STATUS_ID}
          role="status"
          className={`rounded-lg border p-4 ${
            state.success
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600'
              : state.code === 'validation'
                ? 'border-orange-500/30 bg-orange-500/10 text-orange-600'
                : 'border-red-500/30 bg-red-500/10 text-red-500'
          }`}
        >
          <div aria-hidden="true" className="mb-2 font-mono text-xs opacity-80">
            <p>{HTTP_STATUS[state.code]}</p>
            <p>{jsonBody}</p>
          </div>
          {state.code === 'validation' ? (
            <ul className="space-y-1">
              {issueKeys.map((key) => (
                <li key={key}>{t(ISSUE_KEYS[key])}</li>
              ))}
            </ul>
          ) : (
            t(MESSAGE_KEYS[state.code])
          )}
        </div>
      )}

      <SubmitButton />
    </form>
  )
}
