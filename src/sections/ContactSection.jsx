import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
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
  const [statusMessage, setStatusMessage] = useState('')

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
      nextErrors.description =
        'Please share a brief description of your project (at least 15 characters).'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (statusMessage) setStatusMessage('')
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[name]
        return copy
      })
    }
  }

  const persistInquiry = (channel) => {
    try {
      const existing = JSON.parse(localStorage.getItem('websarthak-leads') || '[]')
      localStorage.setItem(
        'websarthak-leads',
        JSON.stringify([
          ...existing,
          { ...form, channel, sentAt: new Date().toISOString() },
        ])
      )
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  const buildWhatsAppInquiryUrl = () => {
    const lines = [
      'Hello WebSarthak! I would like to discuss a project:',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Project Type: ${form.projectType}`,
      `Project Description: ${form.description.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
    return getWhatsAppUrl(lines)
  }

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${form.projectType} — ${form.name.trim()}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${form.name.trim()}`,
        `Email: ${form.email.trim()}`,
        form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
        form.company.trim() ? `Company: ${form.company.trim()}` : null,
        `Project Type: ${form.projectType}`,
        '',
        `Project Description:\n${form.description.trim()}`,
      ]
        .filter(Boolean)
        .join('\n')
    )
    return `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`
  }

  const handleSend = (channel) => {
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatusMessage('')
      return
    }

    persistInquiry(channel)

    if (channel === 'whatsapp') {
      window.open(buildWhatsAppInquiryUrl(), '_blank', 'noopener,noreferrer')
      setStatusMessage('Opening WhatsApp with your project details.')
    } else {
      window.location.href = buildMailtoUrl()
      setStatusMessage('Opening your email client with your project details.')
    }
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    handleSend('whatsapp')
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
              <span className="ws-form-title">Project Details</span>
              <span className="ws-form-badge">SEND VIA WHATSAPP OR EMAIL</span>
            </div>

            <form onSubmit={handleFormSubmit} noValidate>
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
                  type="button"
                  onClick={() => handleSend('whatsapp')}
                  className="ws-btn ws-btn-primary"
                >
                  <WhatsAppIcon size={16} />
                  <span>Send via WhatsApp</span>
                  <ArrowUpRight size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => handleSend('email')}
                  className="ws-btn ws-btn-secondary"
                >
                  <Mail size={16} />
                  <span>Send via Email</span>
                </button>
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginTop: '14px',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.28)',
                    fontSize: '13px',
                    color: '#6ee7b7',
                  }}
                >
                  <CheckCircle2 size={15} />
                  <span>{statusMessage}</span>
                </div>
              )}
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
