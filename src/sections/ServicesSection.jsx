import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  Check,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
  TerminalSquare,
} from 'lucide-react'
import { SectionEyebrow, SpotlightCard } from '../components/SpotlightCard'
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '../utils/whatsapp'

const SERVICES = [
  {
    index: '01',
    title: 'Web Development',
    icon: Globe,
    description:
      'High-performance web experiences and database-backed platforms engineered for speed, clarity, and measurable business conversion.',
    capabilities: [
      'Modern business websites',
      'Custom web applications',
      'E-commerce platforms',
      'Responsive interfaces',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.webDev,
  },
  {
    index: '02',
    title: 'Software Development',
    icon: TerminalSquare,
    description:
      'Tailored software systems designed around your internal workflows, data models, and operational control requirements.',
    capabilities: [
      'Custom business software',
      'Management systems',
      'Database-driven applications',
      'Backend engineering',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.softwareDev,
  },
  {
    index: '03',
    title: 'AI & Automation',
    icon: Bot,
    description:
      'Intelligent automation pipelines that eliminate repetitive manual tasks, process documents accurately, and streamline operations.',
    capabilities: [
      'AI-powered workflows',
      'Business process automation',
      'Intelligent document processing',
      'Workflow optimization',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.aiAutomation,
  },
  {
    index: '04',
    title: 'Application Development',
    icon: Layers,
    description:
      'Connected digital applications and resilient API ecosystems built to unify teams, customers, and backend infrastructure.',
    capabilities: [
      'Custom applications',
      'Business applications',
      'API integrations',
      'Scalable system architecture',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.appDev,
  },
]

const EXTENDED_CAPABILITIES = [
  { label: 'Digital Transformation', icon: Sparkles },
  { label: 'Database & Backend Solutions', icon: Database },
  { label: 'Cloud & API Infrastructure', icon: Server },
]

export default function ServicesSection() {
  return (
    <section id="services" className="ws-section">
      <div className="ws-container">
        <div className="ws-section-head">
          <SectionEyebrow index="01">Core Services</SectionEyebrow>
          <h2 className="ws-h2">
            Real Business Solutions.{' '}
            <span className="ws-gradient-text">Not Just Websites.</span>
          </h2>
          <p className="ws-lead">
            We combine full-stack software engineering, modern web architecture, and practical AI
            automation to solve real operational bottlenecks and help companies scale with
            confidence.
          </p>
        </div>

        <div className="ws-services-grid">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <SpotlightCard as="article" className="ws-service-card">
                  <div>
                    <div className="ws-service-top">
                      <div className="ws-service-icon">
                        <Icon size={21} />
                      </div>
                      <span className="ws-service-index">{service.index}</span>
                    </div>

                    <h3 className="ws-service-title">{service.title}</h3>
                    <p className="ws-service-desc">{service.description}</p>

                    <ul className="ws-service-caps">
                      {service.capabilities.map((cap) => (
                        <li className="ws-service-cap" key={cap}>
                          <Check size={14} />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="ws-service-footer">
                    <a
                      href={getWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ws-learn-more"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight size={16} />
                    </a>
                    <span className="ws-service-index">WhatsApp Direct</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>

        <div className="ws-services-extended">
          <div>
            <strong style={{ display: 'block', fontSize: '15px', marginBottom: '4px' }}>
              End-to-End Engineering Capabilities
            </strong>
            <span style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              Every engagement is backed by solid architecture, clean data modeling, and reliable
              deployment.
            </span>
          </div>
          <div className="ws-extended-tags">
            {EXTENDED_CAPABILITIES.map((item) => {
              const Icon = item.icon
              return (
                <span className="ws-tag-pill" key={item.label}>
                  <Icon size={14} />
                  <span>{item.label}</span>
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
