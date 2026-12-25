import Scene from '../Scene'
import { ROLE } from '../../content/about'

const NAME = 'Jared Chapman'

export default function Abstract() {
  return (
    <Scene id="abstract" label="Abstract" length={120}>
      {(p) => (
        <div>
          <p className="bp-label">\begin&#123;document&#125;</p>
          <h1 aria-label={NAME} className="bp-title">
            {NAME.split(' ').map((word, w) => (
              <span key={word} aria-hidden="true" className="bp-word">
                {[...word].map((ch, i) => {
                  // The first letters are already set at the top of the page; scrolling typesets the rest.
                  const o = Math.min(1, Math.max(0, 3 + p * (NAME.length + 4) - (w * 6 + i)))
                  return <span key={i} style={{ opacity: Math.max(0.12, o), transform: `translateY(${(1 - o) * 14}px)` }}>{ch}</span>
                })}
              </span>
            ))}
          </h1>
          <p className="bp-sub">{ROLE}</p>
          <p className="bp-label">scroll ↓ to compile</p>
        </div>
      )}
    </Scene>
  )
}
