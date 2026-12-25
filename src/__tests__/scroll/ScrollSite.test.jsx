import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ScrollSite from '../../scroll/ScrollSite'
import { STATEMENTS } from '../../content/about'
import { allArticles } from '../../content/writing'
import { certifications } from '../../content/resume'

const renderSite = () => render(<ScrollSite onOpenGame={() => {}} />)

describe('ScrollSite', () => {
  it('renders every scene in order, with section navigation', () => {
    const { container } = renderSite()
    const order = [...container.querySelectorAll('[data-scene]')].map((n) => n.dataset.scene)
    expect(order).toEqual(['Abstract', 'Proof', 'Lemmas', 'Algorithm', 'References', 'Appendix', 'Terminal', 'Contact'])
    expect(screen.getByRole('navigation', { name: 'Sections' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('Jared Chapman')
  })

  it('has all content in the DOM before any scrolling', () => {
    const { container } = renderSite()
    const text = container.textContent
    for (const s of [...STATEMENTS, ...allArticles.map((a) => a.title), ...certifications.map((c) => c.name)]) {
      expect(text).toContain(s)
    }
  })

  it('does not steal focus for the terminal', () => {
    renderSite()
    expect(document.activeElement).toBe(document.body)
  })

  it('unlocks page scrolling only while mounted', () => {
    const { unmount } = renderSite()
    expect(document.documentElement).toHaveClass('bp-page')
    unmount()
    expect(document.documentElement).not.toHaveClass('bp-page')
  })
})
