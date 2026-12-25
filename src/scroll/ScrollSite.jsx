import { useEffect } from 'react'
import BlueprintFrame from './BlueprintFrame'
import SectionNav from './SectionNav'
import Abstract from './scenes/Abstract'
import Proof from './scenes/Proof'
import Lemmas from './scenes/Lemmas'
import Algorithm from './scenes/Algorithm'
import References from './scenes/References'
import Appendix from './scenes/Appendix'
import QED from './scenes/QED'
import Contact from './scenes/Contact'
import KonamiCode from '../components/KonamiCode'

export default function ScrollSite({ onOpenGame }) {
  // The desktop locks page scrolling (body overflow: hidden); this view needs it back.
  useEffect(() => {
    document.documentElement.classList.add('bp-page')
    return () => document.documentElement.classList.remove('bp-page')
  }, [])

  return (
    <BlueprintFrame>
      <SectionNav onOpenGame={onOpenGame} />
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
