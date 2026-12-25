import { useEffect, useState } from 'react'

// Grid background, margin ruler and a scroll-position readout.
export default function BlueprintFrame({ children }) {
  const [y, setY] = useState(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setY(max > 0 ? window.scrollY / max : 0)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="bp">
      <div className="bp-grid" aria-hidden="true" style={{ backgroundPositionY: `${-y * 240}px` }} />
      <div className="bp-ruler" aria-hidden="true" />
      <div className="bp-readout" aria-hidden="true">y = {y.toFixed(2)}</div>
      <main>{children}</main>
    </div>
  )
}
