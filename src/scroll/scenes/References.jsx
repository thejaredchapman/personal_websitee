import Scene from '../Scene'
import Card from '../Card'
import { publications, handouts } from '../../content/writing'

// HTML articles open directly; markdown ones open in the desktop's Writing window.
const urlFor = (a) => a.htmlSrc ?? `/?read=${a.id}`

export default function References() {
  let n = 0
  const list = (name, items) => (
    <>
      <h3 className="bp-group">{name}</h3>
      <div className="bp-cards">
        {items.map((a) => <Card key={a.id} label={`[${++n}]`} title={a.title} desc={a.description} tags={a.tags} url={urlFor(a)} />)}
      </div>
    </>
  )
  return (
    <Scene id="references" label="References" pin={false}>
      {() => {
        n = 0
        return (
          <div className="bp-wide">
            <h2 className="bp-h2"><em>References.</em> <span className="bp-label">writing</span></h2>
            {list('Publications', publications)}
            {list('Developer guides', handouts)}
          </div>
        )
      }}
    </Scene>
  )
}
