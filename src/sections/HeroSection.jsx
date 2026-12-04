import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '../utils/whatsapp'

const ARCHITECTURE_VIEWS = [
  {
    id: 'automation',
    label: 'AI & Automation',
    icon: Bot,
    caption: 'workflow.engine / active',
    nodes: [
      {
        title: 'Unstructured Business Inputs',
        sub: 'Bills, documents, forms, and operational records ingested cleanly',
        tag: 'INPUT LAYER',
        icon: Layers,
      },
      {
        title: 'AI Processing & Validation Engine',
        sub: 'Automated extraction, rule checks, and intelligent workflow routing',
        tag: 'AI PIPELINE',
        icon: Cpu,
        highlighted: true,
      },
      {
        title: 'Structured Database & Operations',
        sub: 'Organized records ready for reporting, billing, and business decisions',
        tag: 'SYSTEM OUTPUT',
        icon: Database,
      },
    ],
    footerLeft: 'Automated Execution · Zero Manual Rework',
    footerRight: 'API + Webhook Ready',
  },
  {
    id: 'web',
    label: 'Web Platforms',
    icon: Globe,
    caption: 'platform.web / production',
    nodes: [
      {
        title: 'Responsive Client Interface',
        sub: 'Fast, accessible frontend engineered for discovery and conversion',
        tag: 'PRESENTATION',
        icon: Globe,
      },
      {
        title: 'Role-Based Admin & Enquiry Hub',
        sub: 'Centralized content, admissions, and workflow management controls',
        tag: 'CORE ENGINE',
        icon: Workflow,
        highlighted: true,
      },
      {
        title: 'Relational Data & Search Layer',
        sub: 'Structured storage for courses, institutions, listings, and updates',
        tag: 'PERSISTENCE',
        icon: Database,
      },
    ],
    footerLeft: 'SEO-First Architecture · Sub-Second Interactions',
    footerRight: 'Mobile & Desktop',
  },
  {
    id: 'software',
    label: 'Custom Software',
    icon: Code2,
    caption: 'systems.core / modular',
    nodes: [
      {
        title: 'Business Domain Modeling',
        sub: 'Tailored modules mapped directly to how your operations run',
        tag: 'ARCHITECTURE',
        icon: Layers,
      },
      {
        title: 'API Integrations & Backend Logic',
        sub: 'Reliable services connecting internal tools and external systems',
        tag: 'BACKEND',
        icon: Code2,
        highlighted: true,
      },
      {
        title: 'Security, Audit & Scalability',
        sub: 'Maintainable codebase built to expand as business needs grow',
        tag: 'RELIABILITY',
        icon: ShieldCheck,
      },
    ],
    footerLeft: 'Custom-Built Solutions · Maintainable Codebase',
    footerRight: 'Built to Scale',
  },
]

const CAPABILITY_STRIP = [
  'Website Design & Development',
  'Custom Software Development',
  'Application Development',
  'AI Integration & Automation',
  'Business Process Automation',
  'Digital Transformation',
  'Database & Backend Solutions',
]

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState('automation')
  const currentView =
    ARCHITECTURE_VIEWS.find((view) => view.id === activeTab) || ARCHITECTURE_VIEWS[0]

  const scrollToProjects = (e) => {
    e.preventDefault()
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section id="home" className="ws-hero">
        <div className="ws-hero-grid-bg" aria-hidden="true" />
        <div className="ws-hero-beam" aria-hidden="true" />

        <div className="ws-container ws-hero-layout">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ws-hero-credibility">
              <span className="ws-pulse-dot" aria-hidden="true" />
              <span>Engineering digital solutions. Automating possibilities.</span>
            </div>

            <h1 className="ws-hero-title">
              We Build Technology That{' '}
              <span className="ws-gradient-text">Moves Businesses Forward.</span>
            </h1>

            <p className="ws-hero-desc">
              From powerful digital experiences to intelligent automation, we engineer solutions
              that help businesses work smarter, operate faster, and scale further.
            </p>

            <div className="ws-hero-ctas">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="ws-btn ws-btn-primary"
              >
                <span>Explore Our Work</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="ws-btn ws-btn-secondary"
              >
                <WhatsAppIcon size={16} />
                <span>Start a Project</span>
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="ws-hero-pillars">
              <div className="ws-hero-pillar">
                <Code2 size={15} />
                <span>Custom Software &amp; Web Platforms</span>
              </div>
              <div className="ws-hero-pillar">
                <Bot size={15} />
                <span>AI &amp; Workflow Automation</span>
              </div>
              <div className="ws-hero-pillar">
                <Database size={15} />
                <span>Scalable Backend Systems</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ws-console-card" aria-label="WebSarthak Engineering Architecture Preview">
              <div className="ws-console-topbar">
                <div className="ws-console-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="ws-console-title">{currentView.caption}</span>
                <span className="ws-console-status">
                  <span className="ws-console-status-dot" aria-hidden="true" />
                  ONLINE
                </span>
              </div>

              <div className="ws-console-tabs" role="tablist" aria-label="Solution Architectures">
                {ARCHITECTURE_VIEWS.map((view) => {
                  const Icon = view.icon
                  const isActive = view.id === activeTab
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`ws-console-tab ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveTab(view.id)}
                    >
                      <Icon size={14} />
                      <span>{view.label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="ws-console-body">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentView.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="ws-console-pipeline"
                  >
                    {currentView.nodes.map((node, idx) => {
                      const NodeIcon = node.icon
                      return (
                        <React.Fragment key={node.title}>
                          <div
                            className={`ws-console-node ${node.highlighted ? 'highlighted' : ''}`}
                          >
                            <div className="ws-console-node-left">
                              <div className="ws-console-icon-box">
                                <NodeIcon size={16} />
                              </div>
                              <div>
                                <div className="ws-console-node-title">{node.title}</div>
                                <p className="ws-console-node-sub">{node.sub}</p>
                              </div>
                            </div>
                            <span className="ws-console-tag">{node.tag}</span>
                          </div>
                          {idx < currentView.nodes.length - 1 && (
                            <div className="ws-console-connector" aria-hidden="true">
                              <span className="ws-console-connector-line" />
                              <span>pipeline.next()</span>
                            </div>
                          )}
                        </React.Fragment>
                      )
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="ws-console-footer">
                <span>{currentView.footerLeft}</span>
                <span>{currentView.footerRight}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="ws-capability-strip" aria-label="Core Technology Capabilities">
        <div className="ws-container ws-capability-list">
          {CAPABILITY_STRIP.map((item) => (
            <div className="ws-capability-item" key={item}>
              <span aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
