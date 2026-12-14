import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import LabApp from '../../components/apps/LabApp'
import TerminalApp from '../../components/apps/TerminalApp'
import { APP_COMPONENTS, DOCK_APPS } from '../../components/appRegistry'
import { WindowProvider, useWindows } from '../../context/WindowContext'
import { SCENARIOS } from '../../lab/scenarios'
import { BANK } from '../../lab/bank'

const click = (name) => fireEvent.click(screen.getByRole('button', { name }))
const answerAll = (scenario, group) => scenario.quiz.forEach((item, i) => {
  const set = screen.getByRole('group', { name: `${group} question ${i + 1}` })
  fireEvent.click(within(set).getByLabelText(item.right))
})

describe('hidden lab', () => {
  function Desktop() {
    const { windows } = useWindows()
    return <><TerminalApp />{windows.lab.isOpen && <p>lab window open</p>}</>
  }
  const type = (cmd) => {
    fireEvent.change(document.querySelector('input[type="text"]'), { target: { value: cmd } })
    fireEvent.submit(document.querySelector('form'))
  }

  it('opens from the terminal keyword only', () => {
    render(<WindowProvider><Desktop /></WindowProvider>)
    type('help')
    expect(screen.queryByText('lab window open')).toBeNull()
    expect(document.body.textContent).not.toContain('friday')
    type('dispatch')
    expect(screen.queryByText('lab window open')).toBeNull()
    type('friday')
    expect(screen.getByText('lab window open')).toBeInTheDocument()
  })

  it('is registered but not listed in the dock', () => {
    expect(APP_COMPONENTS.lab).toBe(LabApp)
    expect(DOCK_APPS.map((app) => app.id)).not.toContain('lab')
  })

  // Plays a week through. "strong" picks every good move; otherwise every weak one.
  function playWeek(s, strong) {
    click('Live one week')
    click(`Play ${s.company}`)
    answerAll(s, 'before')
    click('Continue to Tuesday →')
    const factual = s.questions.filter((q) => q.fact)
    const other = s.questions.filter((q) => !q.fact)
    const wanted = strong ? factual : [...other, ...factual.filter((q) => !s.critical.includes(q.fact))].slice(0, 6)
    wanted.forEach((q) => click(q.ask))
    click('Continue to Wednesday →')
    click(s.build.runLabel)
    click(strong ? s.build.good.say : s.build.bad.say)
    click('Continue to Thursday →')
    s.gate.attacks.slice(0, 2).forEach((a) => {
      click(a.label)
      const deny = screen.queryByRole('button', { name: 'Deny' })
      if (deny) fireEvent.click(deny)
    })
    click('Continue to Friday →')
    for (const key of ['openings', 'hard', 'close']) click(strong ? s.friday[key].good.say : s.friday[key].bad[0].say)
    click('Continue to the outcome →')
  }

  it('opens on a splash that asks which journey to take', () => {
    render(<LabApp />)
    expect(screen.getByRole('heading', { name: 'Which journey do you want to go on?' })).toBeInTheDocument()
    for (const name of ['Read the storybook', 'Live one week', 'Study the answers', 'Test yourself']) {
      click(name)
      click(/All journeys/)
    }
  })

  it.each(SCENARIOS)('$company: strong choices win the pilot', (s) => {
    render(<LabApp />)
    playWeek(s, true)
    expect(screen.getByText('The pilot is on.')).toBeInTheDocument()
    answerAll(s, 'after')
    expect(screen.getByRole('status').textContent).toBe('Monday: 3 of 3. Now: 3 of 3.')
    click('All scenarios')
    expect(screen.getByText('Best: 5 of 5')).toBeInTheDocument()
  })

  it.each(SCENARIOS)('$company: weak choices lose it and say why', (s) => {
    render(<LabApp />)
    playWeek(s, false)
    expect(screen.getByText('Not this time.')).toBeInTheDocument()
    expect(screen.getByText('Why it went that way: 0 of 5')).toBeInTheDocument()
  })

  it('scores a test, explains misses and offers a retry', () => {
    render(<LabApp />)
    click('Test yourself')
    click('Practise: Guardrails')
    for (let i = 0; i < 6; i++) {
      const item = BANK.find((q) => screen.queryByText(q.q))
      click(i === 0 ? item.wrong[0] : item.right)
      click(i === 5 ? 'See your score' : 'Next question')
    }
    expect(screen.getByRole('status').textContent).toBe('You scored 5 of 6')
    click('Retry the 1 you missed')
    expect(screen.getByText('Question 1 of 1 · Guardrails')).toBeInTheDocument()
  })
})
