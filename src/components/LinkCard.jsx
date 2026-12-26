import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

export function LinkCard({ link, index }) {
  const Icon = link.icon
  const prefersReducedMotion = useReducedMotion()
  const isUnavailable = !link.url

  function handlePointerMove(event) {
    if (prefersReducedMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.setProperty('--pointer-x', `${x * 100}%`)
    event.currentTarget.style.setProperty('--pointer-y', `${y * 100}%`)
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 4}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
  }

  function resetPointer(event) {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <motion.a
      className={`link-card ${link.className || ''}${isUnavailable ? ' link-card-unavailable' : ''}`}
      href={link.url || undefined}
      target={isUnavailable ? undefined : '_blank'}
      rel={isUnavailable ? undefined : 'noreferrer'}
      aria-label={isUnavailable ? `${link.title}: URL not set` : `${link.title}, opens in a new tab`}
      aria-disabled={isUnavailable || undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.48, delay: prefersReducedMotion ? 0 : index * 0.07 }}
    >
      <div className="card-top">
        <span className="card-icon"><Icon size={18} strokeWidth={1.6} /></span>
        <span className="card-label">{link.label}</span>
        <ArrowUpRight className="card-arrow" size={18} strokeWidth={1.5} />
      </div>
      <div className="card-copy">
        <h3>{link.title}</h3>
        <p>{link.description}</p>
      </div>
      {isUnavailable && <span className="card-setup-note">ADD URL IN CONFIG</span>}
      <span className="card-glow" aria-hidden="true" />
    </motion.a>
  )
}
