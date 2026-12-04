export const WHATSAPP_NUMBER = '916299768128'
export const WHATSAPP_DISPLAY = '+91 62997 68128'
export const COMPANY_EMAIL = 'websarthaks@gmail.com'
export const COMPANY_DOMAIN = 'https://websarthak.me'

export const WHATSAPP_MESSAGES = {
  default:
    'Hello WebSarthak! I visited your website and would like to discuss a project. Please share more information about your services.',
  hero:
    "Hello WebSarthak! I'm interested in starting a project. Let's discuss my requirements.",
  webDev:
    "Hello WebSarthak! I'm interested in your website development services.",
  softwareDev:
    "Hello WebSarthak! I'm interested in custom software and backend engineering services.",
  aiAutomation:
    'Hello WebSarthak! I want to explore AI and business automation solutions for my business.',
  appDev:
    "Hello WebSarthak! I'm interested in custom application development and API integrations.",
  general:
    "Hello WebSarthak! I'd like to connect with your team regarding a business inquiry.",
  caseStudyKanha:
    "Hello WebSarthak! I saw the Kanha Transport billing automation case study and would like to explore workflow automation for my business.",
  caseStudyZeros:
    "Hello WebSarthak! I saw the ZEROS Education Services platform case study and would like to discuss building a custom digital platform.",
}

/**
 * Generates a properly URL-encoded WhatsApp click-to-chat URL for +91 6299768128.
 * @param {string} message - Contextual pre-filled message
 * @returns {string}
 */
export function getWhatsAppUrl(message = WHATSAPP_MESSAGES.default) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
