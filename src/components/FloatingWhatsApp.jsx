import React from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp'

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl(WHATSAPP_MESSAGES.default)}
      target="_blank"
      rel="noopener noreferrer"
      className="ws-floating-wa"
      aria-label="Chat with WebSarthak on WhatsApp"
      title="Chat with WebSarthak on WhatsApp"
    >
      <span className="ws-floating-wa-icon">
        <WhatsAppIcon size={18} />
      </span>
      <span className="ws-floating-wa-label">Chat on WhatsApp</span>
    </a>
  )
}
