import Scene from '../Scene'
import Card from '../Card'
import { workProjects, personalProjects, claudeBuilds, devProjects, mcpProjects } from '../../content/projects'

const GROUPS = [
  { name: 'Work', items: workProjects },
  { name: 'Personal', items: personalProjects },
  { name: 'Built with Claude', items: claudeBuilds },
  { name: 'Developer tools', items: devProjects },
  { name: 'MCP servers', items: mcpProjects },
]

// Lemma numbers run continuously across groups.
const startOf = (g) => GROUPS.slice(0, g).reduce((n, group) => n + group.items.length, 0)

export default function Lemmas() {
  return (
    <Scene id="lemmas" label="Lemmas" pin={false}>
      {() => (
        <div className="bp-wide">
          <h2 className="bp-h2"><em>Lemmas.</em> <span className="bp-label">things built and shipped</span></h2>
          {GROUPS.map((group, g) => (
            <div key={group.name}>
              <h3 className="bp-group">{group.name}</h3>
              <div className="bp-cards">
                {group.items.map((item, i) => (
                  <Card
                    key={item.title ?? item.name}
                    label={`Lemma ${startOf(g) + i + 1}`}
                    title={item.title ?? item.name}
                    meta={item.company && `${item.company} · ${item.period}`}
                    desc={item.desc}
                    tags={item.tags}
                    url={item.url}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Scene>
  )
}
