'use server'

import { headers } from 'next/headers'
import { Resend } from 'resend'
import { escapeHtml } from '@/lib/escape-html'
import { isRateLimited } from '@/lib/rate-limit'

export type ContactCode =
  | 'success'
  | 'fields'
  | 'email'
  | 'nameLength'
  | 'messageLength'
  | 'rateLimit'
  | 'send'
  | 'unexpected'

export interface ContactValues {
  name: string
  email: string
  message: string
}

export interface ActionResponse {
  success: boolean
  code: ContactCode
  // Echoed back on failure so the form can keep what the user typed
  values?: ContactValues
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fail = (code: ContactCode, values?: ContactValues): ActionResponse => ({
  success: false,
  code,
  values,
})

export async function sendContactEmail(
  _prevState: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  let values: ContactValues | undefined

  try {
    // Honeypot: real users never fill the hidden "website" field
    if (formData.get('website')) return fail('send')

    const name = String(formData.get('name') ?? '').trim().slice(0, 100)
    const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 100)
    const message = String(formData.get('message') ?? '').trim().slice(0, 1000)

    values = { name, email, message }

    if (!name || !email || !message) return fail('fields', values)
    if (!EMAIL_REGEX.test(email)) return fail('email', values)
    if (name.length < 2) return fail('nameLength', values)
    if (message.length < 10) return fail('messageLength', values)

    const requestHeaders = await headers()
    const ip = requestHeaders.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
    if (isRateLimited(ip)) return fail('rateLimit', values)

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeMessage = escapeHtml(message)
    const subjectName = name.replace(/[\r\n]+/g, ' ')

    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>', // Use verified domain or resend default
      to: process.env.CONTACT_EMAIL || 'kilamper.dev@outlook.es',
      replyTo: email,
      subject: `Nuevo mensaje de ${subjectName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Nuevo mensaje desde tu portfolio</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Nombre:</strong> ${safeName}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${safeEmail}</p>
          </div>
          <div style="background-color: #fff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <h3 style="color: #555; margin-top: 0;">Mensaje:</h3>
            <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
          </div>
          <p style="color: #888; font-size: 12px; margin-top: 20px;">
            Este mensaje fue enviado desde el formulario de contacto de tu portfolio.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error.name)
      return fail('send', values)
    }

    return { success: true, code: 'success' }
  } catch (error) {
    console.error('Server action error:', error instanceof Error ? error.message : 'unknown')
    return fail('unexpected', values)
  }
}
