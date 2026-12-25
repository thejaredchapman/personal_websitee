const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]]
const key = (r, c) => `${r},${c}`
const h = ([r, c], [gr, gc]) => Math.abs(r - gr) + Math.abs(c - gc)

// grid: 1 = wall, 0 = open. Returns cells in expansion order and a shortest path ([] if none).
export function aStar(grid, start, goal) {
  const rows = grid.length, cols = grid[0].length
  const g = new Map([[key(...start), 0]])
  const came = new Map()
  const open = [{ pos: start, f: h(start, goal) }]
  const closed = new Set()
  const visited = []

  while (open.length) {
    open.sort((a, b) => a.f - b.f)
    const { pos } = open.shift()
    const k = key(...pos)
    if (closed.has(k)) continue
    closed.add(k)
    visited.push(pos)

    if (pos[0] === goal[0] && pos[1] === goal[1]) {
      const path = [pos]
      let cur = k
      while (came.has(cur)) {
        const prev = came.get(cur)
        path.unshift(prev)
        cur = key(...prev)
      }
      return { visited, path }
    }

    for (const [dr, dc] of DIRS) {
      const r = pos[0] + dr, c = pos[1] + dc
      if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] === 1) continue
      const nk = key(r, c)
      const ng = g.get(k) + 1
      if (ng < (g.get(nk) ?? Infinity)) {
        g.set(nk, ng)
        came.set(nk, pos)
        open.push({ pos: [r, c], f: ng + h([r, c], goal) })
      }
    }
  }
  return { visited, path: [] }
}

// Deterministic pseudo-random walls (LCG) so renders are stable.
export function makeMaze(rows, cols) {
  let s = 1337
  const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
  const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (rnd() < 0.27 ? 1 : 0)))
  grid[0][0] = 0
  grid[rows - 1][cols - 1] = 0
  return grid
}
