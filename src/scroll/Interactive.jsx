import { gsap } from './gsap'
import useReducedMotion from './useReducedMotion'

// Hover is a CSS color shift (.bp-interactive); click is a GSAP ripple.
export default function Interactive({ as = 'div', className = '', onClick, children, ref, ...rest }) {
  const Tag = as
  const reduced = useReducedMotion()

  const handleClick = (e) => {
    onClick?.(e)
    if (reduced) return
    const host = e.currentTarget
    const rect = host.getBoundingClientRect()
    const ripple = document.createElement('span')
    ripple.className = 'bp-ripple'
    ripple.style.left = `${e.clientX - rect.left}px`
    ripple.style.top = `${e.clientY - rect.top}px`
    host.appendChild(ripple)
    gsap.to(ripple, { scale: 14, opacity: 0, duration: 0.7, ease: 'power2.out', onComplete: () => ripple.remove() })
  }

  return (
    <Tag ref={ref} className={`bp-interactive ${className}`} onClick={handleClick} {...rest}>
      {children}
    </Tag>
  )
}
