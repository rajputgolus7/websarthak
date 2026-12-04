import React, { useRef } from 'react'

export function SpotlightCard({ children, className = '', as: Component = 'div', ...props }) {
  const cardRef = useRef(null)

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`spotlight-card ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export function SectionEyebrow({ children, index }) {
  return (
    <div className="ws-eyebrow">
      {index && <span className="ws-eyebrow-index">{index}</span>}
      <span className="ws-eyebrow-dot" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}
