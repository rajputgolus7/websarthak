import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { SectionEyebrow, SpotlightCard } from '../components/SpotlightCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import {
  COMPANY_DOMAIN,
  COMPANY_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../utils/whatsapp'

const PROJECT_TYPES = [
  'Website Design & Development',
  'Custom Software Development',
  'Application Development',
  'AI Integration & Automation',
  'Business Process Automation',
  'Digital Transformation',
  'Database & Backend Solutions',
]

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '',
  projectType: 'Website Design & Development',
  description: '',
}

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submittedData, setSubmittedData] = useState(null)

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (form.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.'
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      nextErrors.description = 'Please share a brief description of your project (at least 15 characters).'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[name]
        return copy
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    setTimeout(() => {
      try {
        const existing = JSON.parse(localStorage.getItem('websarthak-leads') || '[]')
        localStorage.setItem(
          'websarthak-leads',
          JSON.stringify([
            ...existing,
            { ...form, submittedAt: new Date().toISOString() },
          ])
        )
      } catch {
        // Ignore storage quota or private-mode restrictions
      }
      setSubmittedData({ ...form })
      setSubmitting(false)
    }, 350)
  }

  const buildSubmittedWhatsAppUrl = () => {
    if (!submittedData) return getWhatsAppUrl(WHATSAPP_MESSAGES.general)
    const lines = [
      'Hello WebSarthak! I just submitted a project inquiry on websarthak.me:',
      `Name: ${submittedData.name}`,
      `Email: ${submittedData.email}`,
      submittedData.phone ? `Phone: ${submittedData.phone}` : null,
      submittedData.company ? `Company: ${submittedData.company}` : null,
      `Project Type: ${submittedData.projectType}`,
      `Requirements: ${submittedData.description}`,
    ]
      .filter(Boolean)
      .join('\n')
    return getWhatsAppUrl(lines)
  }

  const buildSubmittedMailto = () => {
    if (!submittedData) return `mailto:${COMPANY_EMAIL}`
    const subject = encodeURIComponent(
      `Project Inquiry: ${submittedData.projectType} — ${submittedData.name}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${submittedData.name}`,
        `Email: ${submittedData.email}`,
        submittedData.phone ? `Phone: ${submittedData.phone}` : null,
        submittedData.company ? `Company: ${submittedData.company}` : null,
        `Project Type: ${submittedData.projectType}`,
        '',
        `Project Description:\n${submittedData.description}`,
      ]
        .filter(Boolean)
        .join('\n')
    )
    return `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="ws-section">
      <div className="ws-container ws-contact-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow index="07">Contact WebSarthak</SectionEyebrow>
          <h2 className="ws-h2" style={{ marginBottom: '18px' }}>
            Have an Idea?{' '}
            <span className="ws-gradient-text">Let&apos;s Engineer It.</span>
          </h2>
          <p className="ws-lead">
            Whether you need a powerful website, custom software, or intelligent business
            automation, let&apos;s discuss how we can make it happen.
          </p>

          <div className="ws-contact-channels">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block' }}
            >
              <SpotlightCard className="ws-channel-card">
                <div className="ws-channel-left">
                  <div className="ws-channel-icon whatsapp">
                    <WhatsAppIcon size={19} />
                  </div>
                  <div>
                    <div className="ws-channel-label">Direct WhatsApp Conversation</div>
                    <div className="ws-channel-value">{WHATSAPP_DISPLAY}</div>
                  </div>
                </div>
                <span className="ws-btn ws-btn-whatsapp ws-btn-sm">
                  <span>Message</span>
                  <ArrowUpRight size={14} />
                </span>
              </SpotlightCard>
            </a>

            <a href={`mailto:${COMPANY_EMAIL}`} style={{ display: 'block' }}>
              <SpotlightCard className="ws-channel-card">
                <div className="ws-channel-left">
                  <div className="ws-channel-icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="ws-channel-label">Email</div>
                    <div className="ws-channel-value">{COMPANY_EMAIL}</div>
                  </div>
                </div>
                <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
              </SpotlightCard>
            </a>

            <a
              href={COMPANY_DOMAIN}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block' }}
            >
              <SpotlightCard className="ws-channel-card">
                <div className="ws-channel-left">
                  <div className="ws-channel-icon">
                    <Globe size={18} />
                  </div>
                  <div>
                    <div className="ws-channel-label">Official Website</div>
                    <div className="ws-channel-value">websarthak.me</div>
                  </div>
                </div>
                <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
              </SpotlightCard>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <SpotlightCard className="ws-form-card">
            <div className="ws-form-header">
              <span className="ws-form-title">Project Inquiry</span>
              <span className="ws-form-badge">DIRECT ENGINEERING CONSULTATION</span>
            </div>

            {submittedData ? (
              <div className="ws-form-success" role="status" aria-live="polite">
                <div className="ws-success-icon">
                  <CheckCircle2 size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', margin: 0 }}>
                  Inquiry Prepared for WebSarthak
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', maxWidth: '420px', margin: 0 }}>
                  Thank you, <strong style={{ color: '#fff' }}>{submittedData.name}</strong>. Send
                  your structured project brief directly via WhatsApp or Email so our team can
                  respond right away.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '8px' }}>
                  <a
                    href={buildSubmittedWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ws-btn ws-btn-whatsapp"
                  >
                    <WhatsAppIcon size={16} />
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <a href={buildSubmittedMailto()} className="ws-btn ws-btn-primary">
                    <Mail size={16} />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  className="ws-btn ws-btn-secondary ws-btn-sm"
                  style={{ marginTop: '8px' }}
                  onClick={() => {
                    setSubmittedData(null)
                    setForm(INITIAL_FORM)
                  }}
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="ws-form-grid">
                  <div className="ws-field">
                    <label htmlFor="ws-name">Name *</label>
                    <input
                      id="ws-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={errors.name ? 'error' : ''}
                      aria-invalid={Boolean(errors.name)}
                      required
                    />
                    {errors.name && <span className="ws-field-error">{errors.name}</span>}
                  </div>

                  <div className="ws-field">
                    <label htmlFor="ws-email">Email *</label>
                    <input
                      id="ws-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={errors.email ? 'error' : ''}
                      aria-invalid={Boolean(errors.email)}
                      required
                    />
                    {errors.email && <span className="ws-field-error">{errors.email}</span>}
                  </div>

                  <div className="ws-field">
                    <label htmlFor="ws-phone">Phone / WhatsApp</label>
                    <input
                      id="ws-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={errors.phone ? 'error' : ''}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <span className="ws-field-error">{errors.phone}</span>}
                  </div>

                  <div className="ws-field">
                    <label htmlFor="ws-company">Company</label>
                    <input
                      id="ws-company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Company or organization"
                    />
                  </div>

                  <div className="ws-field full">
                    <label htmlFor="ws-project-type">Project Type</label>
                    <select
                      id="ws-project-type"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ws-field full">
                    <label htmlFor="ws-description">Project Description *</label>
                    <textarea
                      id="ws-description"
                      name="description"
                      rows={4}
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Describe your business workflow, technical goals, or what you would like us to build..."
                      className={errors.description ? 'error' : ''}
                      aria-invalid={Boolean(errors.description)}
                      required
                    />
                    {errors.description && (
                      <span className="ws-field-error">{errors.description}</span>
                    )}
                  </div>
                </div>

                <div className="ws-form-actions">
                  <button
                    type="submit"
                    className="ws-btn ws-btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Preparing Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <Send size={15} />
                      </>
                    )}
                  </button>

                  <a
                    href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ws-btn ws-btn-whatsapp"
                  >
                    <WhatsAppIcon size={16} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
