'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { IconMail } from '@tabler/icons-react'
import { sendContactEmail, type ContactCode } from '@/app/actions'
import { useLanguage } from './language-context'

const MESSAGE_KEYS: Record<ContactCode, string> = {
  success: 'contact.success',
  fields: 'contact.error.fields',
  email: 'contact.error.email',
  nameLength: 'contact.error.nameLength',
  messageLength: 'contact.error.messageLength',
  rateLimit: 'contact.error.rateLimit',
  send: 'contact.error.send',
  unexpected: 'contact.error.unexpected',
}

const HTTP_STATUS: Record<ContactCode, string> = {
  success: '200 OK',
  fields: '400 Bad Request',
  email: '400 Bad Request',
  nameLength: '400 Bad Request',
  messageLength: '400 Bad Request',
  rateLimit: '429 Too Many Requests',
  send: '500 Internal Server Error',
  unexpected: '500 Internal Server Error',
}

const fieldClass =
  'w-full rounded-lg border border-outline bg-background/50 px-4 py-3 text-foreground transition-colors duration-200 hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary'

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

  return (
    // key remounts the form after a successful send, which clears the fields
    <form key={state?.success ? 'sent' : 'draft'} action={formAction} className="space-y-4">
      {/* Honeypot field, hidden from users */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px"
      />

      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
          {t('contact.name')}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
          defaultValue={state?.values?.name}
          className={fieldClass}
          placeholder={t('contact.placeholder.name')}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
          {t('contact.email')}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          maxLength={100}
          autoComplete="email"
          defaultValue={state?.values?.email}
          className={fieldClass}
          placeholder={t('contact.placeholder.email')}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
          {t('contact.message')}
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={1000}
          rows={5}
          defaultValue={state?.values?.message}
          className={`${fieldClass} resize-none`}
          placeholder={t('contact.placeholder.message')}
        />
      </div>

      {state && (
        <p
          role="status"
          className={`rounded-lg border p-4 ${
            state.success
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600'
              : 'border-red-500/30 bg-red-500/10 text-red-500'
          }`}
        >
          <span aria-hidden="true" className="mb-1 block font-mono text-xs opacity-80">
            {HTTP_STATUS[state.code]}
          </span>
          {t(MESSAGE_KEYS[state.code])}
        </p>
      )}

      <SubmitButton />
    </form>
  )
}
