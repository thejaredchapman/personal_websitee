import Scene from '../Scene'
import { STATEMENTS } from '../../content/about'

export default function Proof() {
  return (
    <Scene id="proof" label="Proof" length={75 * STATEMENTS.length}>
      {(p) => (
        <div>
          <h2 className="bp-h2"><em>Proof.</em></h2>
          <ol className="bp-proof">
            {STATEMENTS.map((s, i) => {
              const o = Math.min(1, Math.max(0, 1 + p * STATEMENTS.length - i))
              return (
                <li key={s} style={{ opacity: Math.max(0.12, o), transform: `translateX(${(1 - o) * -16}px)` }}>
                  <span className="bp-label">({i + 1})</span> {s}
                </li>
              )
            })}
          </ol>
          <p className="bp-qed" aria-hidden="true" style={{ opacity: p > 0.95 ? 1 : 0 }}>∎</p>
        </div>
      )}
    </Scene>
  )
}
