import React from 'react'
import { motion } from 'framer-motion'
import {
  Code2,
  Compass,
  Layout,
  Rocket,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { SectionEyebrow, SpotlightCard } from '../components/SpotlightCard'

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'Understanding business requirements, operational bottlenecks, and technical challenges.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Strategy',
    desc: 'Planning the right technical architecture, data models, and automation solution.',
    icon: Compass,
  },
  {
    step: '03',
    title: 'Design',
    desc: 'Creating intuitive, responsive, and effective user experiences tailored to your users.',
    icon: Layout,
  },
  {
    step: '04',
    title: 'Development',
    desc: 'Building robust, scalable web, software, and AI-powered automation solutions.',
    icon: Code2,
  },
  {
    step: '05',
    title: 'Testing',
    desc: 'Ensuring reliability, data integrity, performance, and cross-device quality.',
    icon: ShieldCheck,
  },
  {
    step: '06',
    title: 'Deployment & Support',
    desc: 'Launching cleanly into production and supporting ongoing evolution as you scale.',
    icon: Rocket,
  },
]

export default function ProcessSection() {
  return (
    <section id="process" className="ws-section">
      <div className="ws-container">
        <div className="ws-section-head">
          <SectionEyebrow index="05">Development Process</SectionEyebrow>
          <h2 className="ws-h2">
            Structured Engineering From{' '}
            <span className="ws-gradient-text">Discovery to Launch.</span>
          </h2>
          <p className="ws-lead">
            A clear, disciplined six-stage engineering workflow designed to minimize ambiguity and
            deliver dependable software on schedule.
          </p>
        </div>

        <div className="ws-process-grid">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SpotlightCard className="ws-process-card">
                  <div className="ws-process-top">
                    <span className="ws-process-num">{item.step}</span>
                    <Icon size={18} style={{ color: '#71717a' }} />
                  </div>
                  <div>
                    <h3 className="ws-process-title">{item.title}</h3>
                    <p className="ws-process-desc">{item.desc}</p>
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
