'use client'

import { useState, useEffect, FormEvent } from 'react'
import { submitContactForm } from '@/app/actions'
import type { FormSubmitResult } from '@/types'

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

    const form = new FormData(event.currentTarget)
    const response = await submitContactForm(form)

    setResult(response)
    setLoading(false)

    if (response.success) {
      setFormData({ name: '', email: '', subject: '', message: '' })
    }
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
