import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, MapPin, Quote } from 'lucide-react'
import { SectionEyebrow, SpotlightCard } from '../components/SpotlightCard'

const OWNER_TESTIMONIALS = [
  {
    label: 'Owner Testimonial',
    owner: 'Anil Kr Rao',
    role: 'Founder & Owner, ZEROS Education Services',
    location: 'Kota, Rajasthan',
    project: 'Education Platform Development',
    domain: 'https://zerosadmissionservices.net',
    domainLabel: 'zerosadmissionservices.net',
    quote:
      'WebSarthak delivered a complete, centralized digital platform for ZEROS Education Services. Students can easily explore colleges, courses, and admission details online, while our team manages enquiries, news, and updates cleanly from a single administrative dashboard.',
    deliverables: [
      'Responsive Web Platform',
      'College & Course Directory',
      'Admission Enquiry System',
      'Administrative Dashboard',
    ],
    outcome: 'Centralized student discovery & admission workflow.',
  },
  {
    label: 'Owner Testimonial',
    owner: 'Vijay Kumar Rai',
    role: 'Owner, Kanha Transport',
    location: 'Gopalganj, Bihar',
    project: 'Billing Workflow Automation',
    domain: null,
    domainLabel: 'Custom Business Software',
    quote:
      'Managing transport billing used to take repetitive manual effort every day. WebSarthak engineered an automated billing analysis solution that structures our billing information clearly, reduces manual rework, and keeps our billing workflow far more organized.',
    deliverables: [
      'Automated Bill Analysis',
      'Structured Data Processing',
      'Workflow Consistency',
      'Operational Efficiency',
    ],
    outcome: 'Structured, automated billing operations.',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="ws-section ws-section-alt">
      <div className="ws-container">
        <div className="ws-section-head">
          <SectionEyebrow index="04">Client Testimonials</SectionEyebrow>
          <h2 className="ws-h2">
            Trusted by Business Owners{' '}
            <span className="ws-gradient-text">Across India.</span>
          </h2>
          <p className="ws-lead">
            Hear directly from the founders and business owners partnering with WebSarthak on custom
            digital platforms and workflow automation.
          </p>
        </div>

        <div className="ws-testimonials-grid">
          {OWNER_TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.owner}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard as="article" className="ws-client-card">
                <div>
                  <div className="ws-client-header">
                    <span className="ws-client-label">
                      <Quote size={12} />
                      <span>{item.label}</span>
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {item.domainLabel}
                    </span>
                  </div>

                  <div style={{ marginTop: '18px' }}>
                    <div className="ws-testimonial-author">
                      <div>
                        <h3 className="ws-testimonial-author-name" style={{ marginBottom: '2px' }}>
                          {item.owner}
                        </h3>
                        <div className="ws-testimonial-author-role">{item.role}</div>
                      </div>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          color: 'var(--text-secondary)',
                          flexShrink: 0,
                        }}
                      >
                        <MapPin size={12} style={{ color: 'var(--accent-rose)' }} />
                        <span>{item.location}</span>
                      </span>
                    </div>

                    <div className="ws-client-scope">Project: {item.project}</div>

                    <blockquote className="ws-testimonial-quote">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="ws-client-deliverables">
                    {item.deliverables.map((del) => (
                      <span className="ws-deliverable-chip" key={del}>
                        {del}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="ws-client-footer">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={15} style={{ color: '#34d399', flexShrink: 0 }} />
                    <span>{item.outcome}</span>
                  </span>

                  {item.domain ? (
                    <a
                      href={item.domain}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: 'var(--accent-soft)',
                        fontWeight: 600,
                        flexShrink: 0,
                      }}
                    >
                      <span>Visit</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : null}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
