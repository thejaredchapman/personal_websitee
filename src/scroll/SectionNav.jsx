import { useState, useEffect } from 'react'
import Interactive from './Interactive'
import useIsMobile from '../hooks/useIsMobile'

const SECTIONS = [['proof', 'Proof'], ['lemmas', 'Lemmas'], ['references', 'References'], ['appendix', 'Appendix'], ['qed', 'Terminal'], ['contact', 'Contact']]

// A row of links on wide screens; a hamburger menu on phones.
export default function SectionNav({ onOpenGame }) {
  const mobile = useIsMobile()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const items = (
    <>
      {SECTIONS.map(([id, label]) => <Interactive key={id} as="a" href={`#${id}`} onClick={close}>{label}</Interactive>)}
      <Interactive as="button" type="button" onClick={() => { close(); onOpenGame() }}>Asteroids</Interactive>
      <Interactive as="a" href="/">Classic view</Interactive>
    </>
  )

  return (
    <nav aria-label="Sections" className={mobile ? 'bp-nav bp-nav-mobile' : 'bp-nav'}>
      {mobile ? (
        <>
          <button type="button" className="bp-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="bp-menu" onClick={() => setOpen((o) => !o)}>
            <span aria-hidden="true">{open ? '\u2715' : '\u2630'}</span>
          </button>
          {open && <div id="bp-menu" className="bp-menu">{items}</div>}
        </>
      ) : items}
    </nav>
  )
}
