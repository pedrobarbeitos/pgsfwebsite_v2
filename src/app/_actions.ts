'use server'

import { z } from 'zod'
import { Resend } from 'resend'
import { ContactFormSchema, FormDataSchema } from './lib/schema'


type Inputs = z.infer<typeof FormDataSchema>

export async function addEntry(data: Inputs) {
  const result = FormDataSchema.safeParse(data)

  if (result.success) {
    return { success: true, data: result.data }
  }

  if (result.error) {
    return { success: false, error: result.error.format() }
  }
}

type ContactFormInputs = z.infer<typeof ContactFormSchema>

export async function sendEmail(data: ContactFormInputs) {
  const result = ContactFormSchema.safeParse(data)

  if (result.success) {
    const { name, email, message } = result.data
    try {
      const resend = new Resend(process.env.RESEND_API_KEY)
      // Resend reports a rejected email in `error` instead of throwing.
      const { error } = await resend.emails.send({
        from: 'Acme <onboarding@resend.dev>',
        to: ['barbeitos.pedro@gmail.com'],
        subject: 'Contact form submission',
        text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
      })
      if (error) {
        console.error('Contact form email rejected:', error)
        return { success: false }
      }
      return { success: true }
    } catch (error) {
      console.error('Contact form email failed:', error)
      return { success: false }
    }
  }

  if (result.error) {
    return { success: false, error: result.error.format() }
  }
}