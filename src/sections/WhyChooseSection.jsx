import React from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Bot,
  Briefcase,
  Code2,
  Layers,
  MessageSquare,
  Sliders,
} from 'lucide-react'
import { SectionEyebrow, SpotlightCard } from '../components/SpotlightCard'

const REASONS = [
  {
    icon: Briefcase,
    title: 'Business-Oriented Engineering',
    desc: 'We align software architecture directly with operational goals so technology works as a practical business asset.',
    wide: true,
  },
  {
    icon: Sliders,
    title: 'Custom-Built Solutions',
    desc: 'Software and platforms tailored to your exact workflows rather than forcing your team into rigid templates.',
  },
  {
    icon: Code2,
    title: 'Modern Development Practices',
    desc: 'Clean, maintainable codebases built with reliable frameworks, responsive standards, and structured data layers.',
  },
  {
    icon: Bot,
    title: 'Automation-Focused Approach',
    desc: 'Reducing manual friction through intelligent workflows and automated data processing wherever it adds real value.',
  },
  {
    icon: Layers,
    title: 'Scalable Architecture',
    desc: 'Systems designed to grow alongside your operations without needing constant rewrites.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    desc: 'Direct access to engineering progress, clear milestones, and honest technical guidance.',
  },
  {
    icon: Award,
    title: 'Commitment to Quality',
    desc: 'Thorough testing, attention to interface craft, and dependable post-launch support.',
    wide: true,
  },
]

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="ws-section ws-section-alt">
      <div className="ws-container">
        <div className="ws-section-head">
          <SectionEyebrow index="06">Why Choose WebSarthak</SectionEyebrow>
          <h2 className="ws-h2">
            Engineered With Discipline.{' '}
            <span className="ws-gradient-text">Built Around Your Goals.</span>
          </h2>
          <p className="ws-lead">
            No inflated claims — just thoughtful engineering, clear communication, and software
            built to perform reliably in real business environments.
          </p>
        </div>

        <div className="ws-why-grid">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                className={reason.wide ? 'ws-why-card wide' : 'ws-why-card'}
                style={{ padding: 0 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <SpotlightCard className="ws-why-card" style={{ height: '100%' }}>
                  <div className="ws-why-icon">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h3 className="ws-why-title">{reason.title}</h3>
                    <p className="ws-why-desc">{reason.desc}</p>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
