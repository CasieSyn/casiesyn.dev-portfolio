'use server'

import type { FormSubmitResult } from '@/types'

export async function submitContactForm(formData: FormData): Promise<FormSubmitResult> {
  const web3formsKey = process.env.WEB3FORMS_KEY

  if (!web3formsKey) {
    console.error('WEB3FORMS_KEY is not set')
    return {
      success: false,
      message: 'Server configuration error. Please try again later.',
    }
  }

  const data = {
    access_key: web3formsKey,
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
        'User-Agent': 'Mozilla/5.0 (compatible; ContactForm/1.0)',
      },
      body: JSON.stringify(data),
    })

    const responseText = await response.text()

    // Try to parse as JSON
    let result
    try {
      result = JSON.parse(responseText)
    } catch {
      console.error('Web3Forms response:', responseText)
      return {
        success: false,
        message: 'Invalid response from server. Please try again.',
      }
    }

    if (result.success) {
      return {
        success: true,
        message: 'Message sent successfully! I will get back to you soon.',
      }
    } else {
      return {
        success: false,
        message: result.message || 'Failed to send message. Please try again.',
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
