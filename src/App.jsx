import { useState, lazy, Suspense } from 'react'
import BootSequence from './components/BootSequence'
import Desktop from './components/Desktop'
import MenuBar from './components/MenuBar'
import Dock from './components/Dock'
import ClippyBubble from './components/ClippyBubble'
import MobileShell from './components/MobileShell'
import useIsMobile from './hooks/useIsMobile'

const AsteroidsGame = lazy(() => import('./components/AsteroidsGame'))
const ScrollSite = lazy(() => import('./scroll/ScrollSite'))

function App() {
  const [booted, setBooted] = useState(false)
  const [showGame, setShowGame] = useState(false)
  const isMobile = useIsMobile()
  // Opt-in preview of the scrolling site; the desktop stays the default.
  const blueprint = new URLSearchParams(window.location.search).get('view') === 'blueprint'

  return (
    <>
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      {booted && blueprint && (
        <Suspense fallback={null}>
          <ScrollSite onOpenGame={() => setShowGame(true)} />
        </Suspense>
      )}
      {booted && !blueprint && isMobile && <MobileShell onOpenGame={() => setShowGame(true)} />}
      {booted && !blueprint && !isMobile && (
        <>
          <MenuBar />
          <Desktop />
          <Dock onOpenGame={() => setShowGame(true)} />
          <ClippyBubble />
        </>
      )}
      {showGame && (
        <Suspense fallback={<div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 text-white text-xl">Loading game...</div>}>
          <AsteroidsGame onClose={() => setShowGame(false)} />
        </Suspense>
      )}
    </>
  )
}

export default App
