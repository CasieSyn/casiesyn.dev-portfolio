'use server'

import type { FormSubmitResult } from '@/types'

export async function submitContactForm(formData: FormData): Promise<FormSubmitResult> {
  const formspreeId = process.env.FORMSPREE_ID

  if (!formspreeId) {
    console.error('FORMSPREE_ID is not set')
    return {
      success: false,
      message: 'Server configuration error. Please try again later.',
    }
  }

  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  }

  try {
    const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (response.ok) {
      return {
        success: true,
        message: 'Message sent successfully! I will get back to you soon.',
      }
    } else {
      const result = await response.json()
      return {
        success: false,
        message: result.error || 'Failed to send message. Please try again.',
      }
    }
  } catch (error) {
    console.error('Contact form submission error:', error)
    return {
      success: false,
      message: 'An error occurred while sending the message',
    }
  }
}
