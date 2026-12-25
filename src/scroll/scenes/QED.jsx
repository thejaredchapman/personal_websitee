import Scene from '../Scene'
import TerminalApp from '../../components/apps/TerminalApp'

export default function QED() {
  return (
    <Scene id="qed" label="Terminal" pin={false}>
      {() => (
        <div className="bp-wide">
          <h2 className="bp-h2"><em>Q.E.D.</em> <span className="bp-label">try: help</span></h2>
          {/* No autofocus: it would jump the page down here on load. */}
          <div className="bp-terminal"><TerminalApp autoFocus={false} /></div>
        </div>
      )}
    </Scene>
  )
}
