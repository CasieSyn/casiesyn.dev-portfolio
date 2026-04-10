'use client'

import { useState, useEffect, FormEvent } from 'react'
import type { FormSubmitResult } from '@/types'

const WEB3FORMS_KEY = '0f9c1a30-2be7-4f0e-a234-1920f2756864'

export default function ContactForm() {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<FormSubmitResult | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  // Only render form on client to avoid hydration mismatch from browser extensions
  useEffect(() => {
    setMounted(true)
  }, [])

  // Listen for service card clicks to pre-fill subject
  useEffect(() => {
    const handler = (e: Event) => {
      const subject = (e as CustomEvent<{ subject: string }>).detail.subject
      if (subject) {
        setFormData((prev) => ({ ...prev, subject }))
      }
    }
    window.addEventListener('service-inquiry', handler)
    return () => window.removeEventListener('service-inquiry', handler)
  }, [])

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setResult(null)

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
          subject: `New Contact: ${formData.subject}`,
          replyto: formData.email,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setResult({
          success: true,
          message: 'Message sent successfully! I will get back to you soon.',
        })
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setResult({
          success: false,
          message: data.message || 'Failed to send message. Please try again.',
        })
      }
    } catch {
      setResult({
        success: false,
        message: 'An error occurred. Please try again.',
      })
    }

    setLoading(false)
  }

  // Show placeholder during SSR and initial mount to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="row gx-3 gy-4">
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Your Name</label>
            <div className="form-control" style={{ height: '48px' }} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Your Email</label>
            <div className="form-control" style={{ height: '48px' }} />
          </div>
        </div>
        <div className="col-12">
          <div className="form-group">
            <label className="form-label">Subject</label>
            <div className="form-control" style={{ height: '48px' }} />
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <label className="form-label">Your message</label>
            <div className="form-control" style={{ height: '120px' }} />
          </div>
        </div>
        <div className="col-md-12">
          <div className="send">
            <button className="px-btn w-100" type="button" disabled>
              Send Message
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form id="contact-form" onSubmit={onSubmit}>
      <div className="row gx-3 gy-4">
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Your Name</label>
            <input
              name="name"
              placeholder="Name *"
              className="form-control"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Your Email</label>
            <input
              name="email"
              placeholder="Email *"
              className="form-control"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
        <div className="col-12">
          <div className="form-group">
            <label className="form-label">Subject</label>
            <input
              name="subject"
              placeholder="Subject *"
              className="form-control"
              type="text"
              value={formData.subject}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <label className="form-label">Your message</label>
            <textarea
              name="message"
              placeholder="Your message *"
              rows={4}
              className="form-control"
              value={formData.message}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
        {result && (
          <div className="col-12">
            <div
              className={`alert ${result.success ? 'alert-success' : 'alert-danger'}`}
              role="alert"
            >
              {result.message}
            </div>
          </div>
        )}
        <div className="col-md-12">
          <div className="send">
            <button
              className={`px-btn w-100 ${loading ? 'disabled' : ''}`}
              type="submit"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
