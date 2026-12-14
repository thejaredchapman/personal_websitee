import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import LabApp from '../../components/apps/LabApp'
import { TALES } from '../../lab/storybook'
import { SCENARIOS } from '../../lab/scenarios'
import { rumour, weather } from '../../lab/book'

const click = (name) => fireEvent.click(screen.getByRole('button', { name }))
const read = (tale, good) => {
  click(`Open ${tale.title}`)
  for (const page of tale.pages) {
    click(page.choices.find((choice) => choice.good === good).label)
    click('Turn the page')
  }
}

describe('storybook', () => {
  it('tells the same five businesses, with one better choice on every page', () => {
    expect(TALES.map((t) => t.id)).toEqual(SCENARIOS.map((s) => s.id))
    const pages = TALES.flatMap((t) => t.pages)
    for (const page of pages) expect(page.choices.filter((c) => c.good)).toHaveLength(1)
  })

  it('does not give the better choice away by position or length', () => {
    const pages = TALES.flatMap((t) => t.pages)
    const first = pages.filter((p) => p.choices[0].good).length
    const longer = pages.filter((p) => p.choices.find((c) => c.good).label.length > p.choices.find((c) => !c.good).label.length).length
    for (const count of [first, longer]) {
      expect(count).toBeGreaterThanOrEqual(6)
      expect(count).toBeLessThanOrEqual(14)
    }
  })

  it('turns choices into weather and word of mouth', () => {
    const [a, b] = TALES
    const good = a.pages.map((p) => p.choices.findIndex((c) => c.good))
    const weak = good.map((n) => 1 - n)
    expect(weather(a, good)).toBe('bright')
    expect(weather(a, weak)).toBe('stormy')
    expect(rumour(TALES, { [a.id]: weak }, b)).toContain('big promises')
    expect(rumour(TALES, {}, b)).toBeNull()
  })

  for (const good of [true, false]) {
    it(`reads all five tales and retells the week (${good ? 'careful' : 'hasty'} reader)`, () => {
      render(<LabApp />)
      click(/Read the storybook/)
      TALES.forEach((tale) => { read(tale, good); click('Visit another place') })
      click('Tell the story of my week')
      for (const tale of TALES) {
        expect(document.body.textContent).toContain(tale.endings[good ? 'bright' : 'stormy'])
        expect(document.body.textContent).toContain(tale.moral[good ? 0 : 1])
      }
      expect(document.body.textContent).not.toMatch(/incorrect|well done|you scored/i)
    })
  }

  it('lets a reader leave a tale halfway and come back to the same page', () => {
    render(<LabApp />)
    click(/Read the storybook/)
    const [a, b] = TALES
    click(`Open ${a.title}`)
    click(a.pages[0].choices[0].label)
    click('← All five places')
    click(`Open ${b.title}`)
    click('← All five places')
    click('← All journeys')
    click(/Read the storybook/)
    click(`Open ${a.title}`)
    expect(document.body.textContent).toContain(a.pages[1].text)
  })
})
