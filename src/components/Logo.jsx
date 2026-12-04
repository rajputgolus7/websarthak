import React from 'react'
import logoMark from '../assets/websarthak-logo-mark.png'

export default function Logo({ onClick }) {
  return (
    <a
      className="ws-logo"
      href="#home"
      onClick={onClick}
      aria-label="WebSarthak — Return to top"
    >
      <span className="ws-logo-mark">
        <img
          src={logoMark}
          alt="WebSarthak Logo"
          width={45}
          height={26}
          decoding="async"
        />
      </span>
      <span className="ws-logo-wordmark">
        Web<span className="ws-logo-accent">Sarthak</span>
      </span>
    </a>
  )
}
