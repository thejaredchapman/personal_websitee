import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Interactive from '../../scroll/Interactive'
import Scene from '../../scroll/Scene'
import { gsap, ScrollTrigger } from '../../scroll/gsap'
import { aStar, makeMaze } from '../../scroll/algorithm/astar'

const realMatchMedia = window.matchMedia
const reduceMotion = () => {
  window.matchMedia = vi.fn().mockImplementation((q) => ({
    matches: q.includes('reduce'), media: q, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }))
}
afterEach(() => { window.matchMedia = realMatchMedia; vi.mocked(gsap.to).mockClear(); vi.mocked(ScrollTrigger.create).mockClear() })

describe('Interactive', () => {
  it('forwards onClick and animates a ripple', () => {
    const onClick = vi.fn()
    render(<Interactive as="button" onClick={onClick}>Go</Interactive>)
    fireEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(gsap.to).toHaveBeenCalled()
  })

  it('does not animate under reduced motion', () => {
    reduceMotion()
    render(<Interactive as="button">Go</Interactive>)
    fireEvent.click(screen.getByRole('button'))
    expect(gsap.to).not.toHaveBeenCalled()
  })
})

describe('Scene', () => {
  it('pins and starts at 0 with motion', () => {
    const child = vi.fn(() => <p>x</p>)
    render(<Scene id="a" label="Proof">{child}</Scene>)
    expect(child).toHaveBeenLastCalledWith(0)
    expect(ScrollTrigger.create).toHaveBeenCalled()
  })

  it('passes 1 and does not pin under reduced motion', () => {
    reduceMotion()
    const child = vi.fn(() => <p>x</p>)
    render(<Scene id="b" label="Proof">{child}</Scene>)
    expect(child).toHaveBeenLastCalledWith(1)
    expect(ScrollTrigger.create).not.toHaveBeenCalled()
  })
})

describe('aStar', () => {
  it('routes around walls on a shortest path', () => {
    const grid = [[0, 1, 0], [0, 1, 0], [0, 0, 0]]
    expect(aStar(grid, [0, 0], [0, 2]).path).toHaveLength(7)
  })

  it('returns an empty path when unreachable', () => {
    expect(aStar([[0, 1, 0]], [0, 0], [0, 2]).path).toEqual([])
  })

  it('has a solvable maze for the scene', () => {
    expect(aStar(makeMaze(12, 22), [0, 0], [11, 21]).path.length).toBeGreaterThan(0)
  })
})
