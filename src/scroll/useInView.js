import { useRef, useState, useEffect } from 'react'

// Becomes true the first time the element is visible, and stays true.
export default function useInView() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (!ref.current || seen) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setSeen(true)
    }, { threshold: 0.15 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [seen])
  return [ref, seen]
}
