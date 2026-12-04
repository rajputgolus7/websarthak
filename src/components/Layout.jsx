import React, { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight, Mail, Globe } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'
import FloatingWhatsApp from './FloatingWhatsApp'
import {
  COMPANY_DOMAIN,
  COMPANY_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../utils/whatsapp'

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', href)
    }
  }

  return (
    <>
      <header className={`ws-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="ws-container ws-nav-inner">
          <Logo onClick={(e) => handleNavClick(e, '#home')} />

          <nav className="ws-nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`ws-nav-link ${activeId === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ws-nav-actions">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="ws-btn ws-btn-whatsapp ws-btn-sm"
              aria-label="WhatsApp WebSarthak"
            >
              <WhatsAppIcon size={15} />
              <span>WhatsApp</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="ws-btn ws-btn-primary ws-btn-sm"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <button
            type="button"
            className="ws-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="ws-mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <nav className="ws-mobile-nav-list" aria-label="Mobile Menu">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="ws-mobile-nav-link"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </nav>

            <div className="ws-mobile-drawer-footer">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="ws-btn ws-btn-whatsapp"
              >
                <WhatsAppIcon size={17} />
                <span>Chat on WhatsApp ({WHATSAPP_DISPLAY})</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="ws-btn ws-btn-primary"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Footer() {
  const handleAnchor = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="ws-footer">
      <div className="ws-container">
        <div className="ws-footer-grid">
          <div>
            <Logo onClick={(e) => handleAnchor(e, '#home')} />
            <p className="ws-footer-desc">
              WebSarthak engineers custom software, high-performance web platforms, business
              applications, and AI-powered workflow automation for ambitious businesses.
            </p>
          </div>

          <div>
            <div className="ws-footer-heading">Navigation</div>
            <div className="ws-footer-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="ws-footer-heading">Services &amp; Projects</div>
            <div className="ws-footer-links">
              <a href="#services" onClick={(e) => handleAnchor(e, '#services')}>
                Web Development
              </a>
              <a href="#services" onClick={(e) => handleAnchor(e, '#services')}>
                Software Development
              </a>
              <a href="#services" onClick={(e) => handleAnchor(e, '#services')}>
                AI &amp; Automation
              </a>
              <a href="#services" onClick={(e) => handleAnchor(e, '#services')}>
                Application Development
              </a>
              <a
                href="https://zerosadmissionservices.net"
                target="_blank"
                rel="noopener noreferrer"
              >
                ZEROS Education Services
                <ArrowUpRight size={13} />
              </a>
              <a href="#projects" onClick={(e) => handleAnchor(e, '#projects')}>
                Kanha Transport Case Study
              </a>
            </div>
          </div>

          <div>
            <div className="ws-footer-heading">Contact</div>
            <div className="ws-footer-links">
              <a href={`mailto:${COMPANY_EMAIL}`}>
                <Mail size={14} />
                <span>{COMPANY_EMAIL}</span>
              </a>
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={14} />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
              <a href={COMPANY_DOMAIN} target="_blank" rel="noopener noreferrer">
                <Globe size={14} />
                <span>websarthak.me</span>
              </a>
            </div>
          </div>
        </div>

        <div className="ws-footer-bottom">
          <span>© 2026 WebSarthak. All rights reserved.</span>
          <span>Engineering digital solutions. Automating possibilities.</span>
        </div>
      </div>
    </footer>
  )
}

export function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
