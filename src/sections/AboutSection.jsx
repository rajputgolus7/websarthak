import React from 'react'
import { motion } from 'framer-motion'
import { Compass, Cpu, GitBranch, Layers, Users } from 'lucide-react'
import { SectionEyebrow, SpotlightCard } from '../components/SpotlightCard'

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Business-Focused Development',
    desc: 'Every technical decision starts with your operational goal — building systems that solve real workflows rather than adding complexity.',
  },
  {
    icon: Layers,
    title: 'Scalable Architecture',
    desc: 'Clean, modular foundations and structured databases designed to handle growth without costly rebuilds.',
  },
  {
    icon: Cpu,
    title: 'Modern Technology',
    desc: 'Production-grade web frameworks, reliable backend engineering, and contemporary interfaces engineered for speed and clarity.',
  },
  {
    icon: GitBranch,
    title: 'Automation-First Thinking',
    desc: 'We actively identify repetitive manual processes and replace them with structured, dependable automated workflows.',
  },
  {
    icon: Users,
    title: 'Client-Centric Execution',
    desc: 'Direct collaboration, clear milestones, and transparent communication from initial discovery through post-launch support.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="ws-section ws-section-alt">
      <div className="ws-container ws-about-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow index="02">About WebSarthak</SectionEyebrow>
          <h2 className="ws-h2" style={{ marginBottom: '22px' }}>
            Technology With Purpose.{' '}
            <span className="ws-gradient-text">Innovation With Impact.</span>
          </h2>
          <p className="ws-about-statement">
            WebSarthak is a technology and digital solutions company focused on solving practical
            business problems through thoughtful software engineering. We partner with organizations
            that want more than a static online presence — teams ready to modernize operations,
            streamline manual workflows, and build reliable digital infrastructure.
          </p>
          <p className="ws-about-statement">
            Whether architecting a centralized web platform, engineering custom business software,
            or introducing AI-powered automation into daily operations, our focus remains on
            dependable execution and measurable utility.
          </p>

          <div className="ws-about-callout">
            <strong>Built for Practical Business Modernization</strong>
            <p>
              We bridge modern software engineering with real-world operational needs — turning
              fragmented manual processes into structured, scalable digital systems.
            </p>
          </div>
        </motion.div>

        <div className="ws-principles-list">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SpotlightCard className="ws-principle-item">
                  <div className="ws-principle-icon">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="ws-principle-title">{item.title}</h3>
                    <p className="ws-principle-desc">{item.desc}</p>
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
