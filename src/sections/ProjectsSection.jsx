import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Database,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Newspaper,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { SectionEyebrow, SpotlightCard } from '../components/SpotlightCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '../utils/whatsapp'

const ZEROS_HIGHLIGHTS = [
  'Modern responsive website',
  'College discovery and information management',
  'Course and stream organization',
  'Admission enquiry management',
  'Administrative dashboard',
  'Content and news management',
  'Database-driven architecture',
]

const ZEROS_MODULES = [
  {
    icon: GraduationCap,
    title: 'College Discovery',
    desc: 'Centralized institution profiles and searchable admission details.',
  },
  {
    icon: BookOpen,
    title: 'Courses & Streams',
    desc: 'Structured academic streams and program categorization.',
  },
  {
    icon: ClipboardList,
    title: 'Enquiry Management',
    desc: 'Organized student admission enquiry capture and routing.',
  },
  {
    icon: LayoutDashboard,
    title: 'Admin & News CMS',
    desc: 'Administrative dashboard for content, updates, and platform data.',
  },
]

const KANHA_HIGHLIGHTS = [
  'Automated bill analysis',
  'Structured billing data processing',
  'Reduced repetitive manual operations',
  'Improved workflow consistency',
  'Faster handling of billing information',
  'More organized business processes',
]

const KANHA_PIPELINE = [
  {
    step: '01',
    title: 'Billing Documents',
    sub: 'Incoming transport bills and operational records collected for processing.',
    icon: FileText,
    tag: 'SOURCE',
  },
  {
    step: '02',
    title: 'Automated Analysis',
    sub: 'Automated bill analysis extracts and validates key billing fields.',
    icon: Sparkles,
    tag: 'ENGINE',
  },
  {
    step: '03',
    title: 'Structured Information',
    sub: 'Raw bill details normalized into clean, structured billing data.',
    icon: FileSpreadsheet,
    tag: 'DATA',
  },
  {
    step: '04',
    title: 'Organized Billing Workflow',
    sub: 'Consistent, trackable records ready for review and business operations.',
    icon: Workflow,
    tag: 'OUTPUT',
  },
]

export default function ProjectsSection() {
  const [activePipelineStep, setActivePipelineStep] = useState(1)

  return (
    <section id="projects" className="ws-section">
      <div className="ws-container">
        <div className="ws-section-head">
          <SectionEyebrow index="03">Featured Projects &amp; Case Studies</SectionEyebrow>
          <h2 className="ws-h2">
            Engineered in Production.{' '}
            <span className="ws-gradient-text">Built for Real Operations.</span>
          </h2>
          <p className="ws-lead">
            Selected digital platforms and custom automation solutions engineered by WebSarthak to
            solve concrete operational and user-experience challenges.
          </p>
        </div>

        <div className="ws-projects-stack">
          {/* Project 1: ZEROS Education Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard as="article" className="ws-project-card">
              <div>
                <div className="ws-project-meta">
                  <span className="ws-project-badge">
                    Education Technology / Web Development
                  </span>
                  <span className="ws-project-domain">zerosadmissionservices.net</span>
                </div>

                <h3 className="ws-project-title">ZEROS Education Services</h3>
                <p className="ws-project-subhead">
                  Centralized Digital Platform &amp; Admission Management Architecture
                </p>

                <p className="ws-project-desc">
                  Designed and developed a comprehensive digital platform for ZEROS Education
                  Services, helping students explore educational opportunities and access
                  admission-related information through a centralized online experience.
                </p>

                <ul className="ws-project-highlights">
                  {ZEROS_HIGHLIGHTS.map((item) => (
                    <li className="ws-project-highlight" key={item}>
                      <CheckCircle2 size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="ws-project-actions">
                  <a
                    href="https://zerosadmissionservices.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ws-btn ws-btn-primary"
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <a
                    href={getWhatsAppUrl(WHATSAPP_MESSAGES.caseStudyZeros)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ws-btn ws-btn-secondary"
                  >
                    <WhatsAppIcon size={15} />
                    <span>Discuss Similar Platform</span>
                  </a>
                </div>
              </div>

              <div className="ws-case-visual" aria-label="ZEROS Education Platform Architecture">
                <div className="ws-case-visual-header">
                  <span>PLATFORM ARCHITECTURE · ZEROS</span>
                  <span style={{ color: '#fca5a5' }}>LIVE PRODUCTION</span>
                </div>

                <div className="ws-zeros-grid">
                  {ZEROS_MODULES.map((mod) => {
                    const Icon = mod.icon
                    return (
                      <div className="ws-zeros-module" key={mod.title}>
                        <div className="ws-zeros-module-top">
                          <Icon size={16} />
                          <Newspaper size={12} style={{ opacity: 0.35 }} />
                        </div>
                        <h4>{mod.title}</h4>
                        <p>{mod.desc}</p>
                      </div>
                    )
                  })}
                </div>

                <div className="ws-zeros-db-bar">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Database size={14} />
                    Database-Driven Architecture · Centralized Platform
                  </span>
                  <span>zerosadmissionservices.net</span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Project 2: Kanha Transport */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard as="article" className="ws-project-card">
              <div>
                <div className="ws-project-meta">
                  <span className="ws-project-badge violet">
                    Business Automation / Custom Software
                  </span>
                  <span className="ws-project-domain">Case Study · Internal Operations</span>
                </div>

                <h3 className="ws-project-title">Kanha Transport</h3>
                <p className="ws-project-subhead">
                  Transforming Manual Billing Into an Automated Workflow.
                </p>

                <p className="ws-project-desc">
                  Developed a billing analysis and automation solution for Kanha Transport, helping
                  streamline their billing workflow by reducing repetitive manual work and making
                  billing operations more structured and efficient.
                </p>

                <ul className="ws-project-highlights">
                  {KANHA_HIGHLIGHTS.map((item) => (
                    <li className="ws-project-highlight" key={item}>
                      <CheckCircle2 size={15} style={{ color: '#fb7185' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="ws-project-impact">
                  <strong>Business Impact: </strong>
                  Instead of relying on repetitive manual billing activities, the solution
                  introduced an automated workflow to simplify document processing and improve
                  operational efficiency.
                </div>

                <div className="ws-project-actions">
                  <a
                    href={getWhatsAppUrl(WHATSAPP_MESSAGES.caseStudyKanha)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ws-btn ws-btn-primary"
                  >
                    <WhatsAppIcon size={15} />
                    <span>Automate Your Workflow</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              <div
                className="ws-case-visual"
                aria-label="Automated Billing Workflow Pipeline for Kanha Transport"
              >
                <div className="ws-case-visual-header">
                  <span>AUTOMATED BILLING WORKFLOW</span>
                  <span style={{ color: '#fca5a5' }}>INTERACTIVE FLOW</span>
                </div>

                <div className="ws-workflow-flow">
                  {KANHA_PIPELINE.map((item, idx) => {
                    const Icon = item.icon
                    const isActive = idx === activePipelineStep
                    return (
                      <React.Fragment key={item.step}>
                        <button
                          type="button"
                          onClick={() => setActivePipelineStep(idx)}
                          className={`ws-workflow-step ${isActive ? 'active' : ''}`}
                          style={{ width: '100%', textAlign: 'left' }}
                        >
                          <div className="ws-workflow-step-left">
                            <span className="ws-workflow-step-num">{item.step}</span>
                            <div>
                              <div className="ws-workflow-step-title">{item.title}</div>
                              <div className="ws-workflow-step-sub">{item.sub}</div>
                            </div>
                          </div>
                          <Icon
                            size={16}
                            style={{ color: isActive ? '#fca5a5' : '#71717a', flexShrink: 0 }}
                          />
                        </button>
                        {idx < KANHA_PIPELINE.length - 1 && (
                          <div className="ws-workflow-arrow" aria-hidden="true">
                            <ArrowDown size={13} />
                          </div>
                        )}
                      </React.Fragment>
                    )
                  })}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
