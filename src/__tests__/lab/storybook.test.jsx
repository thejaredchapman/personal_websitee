import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import LabApp from '../../components/apps/LabApp'
import { TALES } from '../../lab/storybook'
import { SCENARIOS } from '../../lab/scenarios'
import { rumour, weather } from '../../lab/book'
import { ASK, SETUP, THINK } from '../../lab/think'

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

  it('guides every decision with a paragraph that does not hand over the answer', () => {
    for (const tale of TALES) {
      expect(THINK[tale.id]).toHaveLength(tale.pages.length)
      tale.pages.forEach((page, i) => {
        const paragraph = THINK[tale.id][i]
        expect(paragraph.split(/(?<=[.?!])\s+/).length).toBeGreaterThanOrEqual(10)
        for (const choice of page.choices) {
          expect(paragraph).not.toContain(choice.label)
          expect(paragraph).not.toContain(choice.then)
        }
        expect(paragraph).not.toMatch(/the (right|best|correct) (choice|answer)|you should (choose|pick)/i)
      })
    }
  })

  it('asks its own question before every decision', () => {
    const asks = TALES.flatMap((tale) => {
      expect(ASK[tale.id]).toHaveLength(tale.pages.length)
      return ASK[tale.id]
    })
    for (const ask of asks) expect(ask).toMatch(/^Which .+ do you think .+\?$/)
    expect(new Set(asks).size).toBe(asks.length)
  })

  it('sets the scene for every decision in three sentences', () => {
    for (const tale of TALES) {
      expect(SETUP[tale.id]).toHaveLength(tale.pages.length)
      tale.pages.forEach((page, i) => {
        expect(SETUP[tale.id][i].split(/(?<!Dr\.)(?<=[.?!])\s+/)).toHaveLength(3)
        for (const choice of page.choices) expect(SETUP[tale.id][i]).not.toContain(choice.label)
      })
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
      TALES.forEach((tale) => { read(tale, good); click('Pick another story') })
      click('Tell the story of my week')
      for (const tale of TALES) {
        expect(document.body.textContent).toContain(tale.endings[good ? 'bright' : 'stormy'])
        expect(document.body.textContent).toContain(tale.moral[good ? 0 : 1])
      }
      expect(document.body.textContent).not.toMatch(/incorrect|well done|you scored/i)
    })
  }

  it('lets a reader retry a page and go back one', () => {
    render(<LabApp />)
    click(/Read the storybook/)
    const [a] = TALES
    const [first, second] = a.pages[0].choices
    click(`Open ${a.title}`)
    click(first.label)
    click('Try this page again')
    click(second.label)
    expect(document.body.textContent).toContain(second.then)
    expect(document.body.textContent).not.toContain(first.then)
    click('Turn the page')
    click('← Back a page')
    expect(document.body.textContent).toContain(second.then)
  })

  it('ends each tale with a sheet, answers on request and a way onward', () => {
    render(<LabApp />)
    click(/Read the storybook/)
    const [a, b] = TALES
    read(a, false)
    expect(document.body.textContent).toContain('Your sheet')
    expect(document.body.textContent).not.toContain('Stronger choice')
    click('Show the answers')
    for (const page of a.pages) expect(document.body.textContent).toContain(`Stronger choice: ${page.choices.find((c) => c.good).label}`)
    const day = a.pages[1].day
    click(`Try ${day} again`)
    click(a.pages[1].choices.find((c) => c.good).label)
    for (let i = 1; i < a.pages.length; i++) click('Turn the page')
    click('Show the answers')
    expect(document.body.textContent).toContain('You chose the stronger path here.')
    click(`Next story: ${b.title}`)
    expect(document.body.textContent).toContain(b.pages[0].text)
  })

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
