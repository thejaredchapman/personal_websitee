import { useEffect } from 'react'
import BlueprintFrame from './BlueprintFrame'
import Interactive from './Interactive'
import Abstract from './scenes/Abstract'
import Proof from './scenes/Proof'
import Lemmas from './scenes/Lemmas'
import Algorithm from './scenes/Algorithm'
import References from './scenes/References'
import Appendix from './scenes/Appendix'
import QED from './scenes/QED'
import Contact from './scenes/Contact'
import KonamiCode from '../components/KonamiCode'

const SECTIONS = [['proof', 'Proof'], ['lemmas', 'Lemmas'], ['references', 'References'], ['appendix', 'Appendix'], ['qed', 'Terminal'], ['contact', 'Contact']]

export default function ScrollSite({ onOpenGame }) {
  // The desktop locks page scrolling (body overflow: hidden); this view needs it back.
  useEffect(() => {
    document.documentElement.classList.add('bp-page')
    return () => document.documentElement.classList.remove('bp-page')
  }, [])

  return (
    <BlueprintFrame>
      <nav aria-label="Sections" className="bp-nav">
        {SECTIONS.map(([id, label]) => <Interactive key={id} as="a" href={`#${id}`}>{label}</Interactive>)}
        <Interactive as="button" type="button" onClick={onOpenGame}>Asteroids</Interactive>
        <Interactive as="a" href="/">Desktop</Interactive>
      </nav>
      <Abstract />
      <Proof />
      <Lemmas />
      <Algorithm />
      <References />
      <Appendix />
      <QED />
      <Contact />
      <KonamiCode />
    </BlueprintFrame>
  )
}
