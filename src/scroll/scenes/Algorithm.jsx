import { useMemo } from 'react'
import Scene from '../Scene'
import { aStar, makeMaze } from '../algorithm/astar'

const ROWS = 12, COLS = 22, S = 28
const key = ([r, c]) => `${r},${c}`

export default function Algorithm() {
  const { grid, visited, path } = useMemo(() => {
    const grid = makeMaze(ROWS, COLS)
    return { grid, ...aStar(grid, [0, 0], [ROWS - 1, COLS - 1]) }
  }, [])

  return (
    <Scene id="algorithm" label="Algorithm" length={200}>
      {(p) => {
        const seen = new Set(visited.slice(0, Math.floor(p * visited.length)).map(key))
        const onPath = new Set(p >= 0.95 ? path.map(key) : [])
        return (
          <figure className="bp-figure">
            <svg viewBox={`0 0 ${COLS * S} ${ROWS * S}`} role="img" aria-label="A* pathfinding visualization">
              {grid.map((row, r) => row.map((wall, c) => {
                const k = key([r, c])
                const fill = wall ? '#1b2b45' : onPath.has(k) ? 'var(--bp-amber)' : seen.has(k) ? 'var(--bp-cyan)' : 'transparent'
                return <rect key={k} x={c * S} y={r * S} width={S - 2} height={S - 2} fill={fill} stroke="var(--bp-grid)" />
              }))}
            </svg>
            <figcaption className="bp-label">Fig. 1: A* search, driven by scroll position</figcaption>
          </figure>
        )
      }}
    </Scene>
  )
}
