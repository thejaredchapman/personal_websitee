import { useRef, useState, useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from './gsap'
import useReducedMotion from './useReducedMotion'
import useIsMobile from '../hooks/useIsMobile'

// Pins a section and passes scroll progress (0..1) to its children.
// Reduced motion, mobile and pin={false} never pin and always pass 1.
export default function Scene({ id, label, length = 300, pin = true, children }) {
  const root = useRef(null)
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const pinned = pin && !reduced && !mobile
  const [progress, setProgress] = useState(0)

  useLayoutEffect(() => {
    if (!pinned) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: `+=${length}%`,
        pin: true,
        scrub: true,
        onUpdate: (self) => setProgress(Math.round(self.progress * 100) / 100),
      })
    }, root)
    return () => ctx.revert()
  }, [pinned, length])

  return (
    <div>
      {/* The wrapper keeps React's child order stable when GSAP adds its pin spacer. */}
      <section ref={root} id={id} data-scene={label} aria-label={label} className="bp-scene">
        {children(pinned ? progress : 1)}
      </section>
    </div>
  )
}
