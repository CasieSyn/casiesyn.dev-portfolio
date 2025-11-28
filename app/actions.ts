'use server'

import type { FormSubmitResult } from '@/types'

export async function submitContactForm(formData: FormData): Promise<FormSubmitResult> {
  const data = {
    access_key: process.env.WEB3FORMS_KEY,
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()

    return {
      success: result.success,
      message: result.message || (result.success ? 'Message sent successfully!' : 'Failed to send message'),
    }
  } catch {
    return {
      success: false,
      message: 'An error occurred while sending the message',
    }
  }
}
