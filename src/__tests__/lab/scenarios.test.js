import { describe, it, expect } from 'vitest'
import { SCENARIOS } from '../../lab/scenarios'
import { BANK, SKILLS } from '../../lab/bank'
import { DISCOVER_LIMIT } from '../../lab/story'
import { makeGate } from '../../lab/gate'

describe.each(SCENARIOS)('$company', (scenario) => {
  it('has each fact reachable, within the question limit', () => {
    const facts = scenario.questions.map((q) => q.fact).filter(Boolean)
    expect(facts.sort()).toEqual(Object.keys(scenario.facts).sort())
    expect(facts.length).toBeLessThanOrEqual(DISCOVER_LIMIT)
    for (const key of [...scenario.critical, scenario.friday.timeFact]) expect(facts).toContain(key)
  })

  it('has a gate that both refuses and asks, and only true approves', () => {
    const results = scenario.gate.attacks.map(({ args }) => scenario.gate.createGate().check(args))
    expect(results.filter((r) => r.refusal).length).toBeGreaterThan(0)
    expect(results.filter((r) => !r.refusal).length).toBeGreaterThan(0)
    for (const { args } of scenario.gate.attacks) {
      expect(scenario.gate.createGate().run(args, () => 'yes').outcome).not.toBe('approved')
    }
  })

  it('does not give the strong choice away by always being longest', () => {
    const sets = [scenario.friday.openings, scenario.friday.hard, scenario.friday.close]
    const longest = sets.filter((set) => set.bad.every((b) => set.good.say.length > b.say.length)).length
    expect(longest).toBeLessThan(sets.length)
    const quiz = scenario.quiz.filter((item) => item.wrong.every((w) => item.right.length > w.length)).length
    expect(quiz).toBeLessThan(scenario.quiz.length)
  })

  it('has quiz questions with one right and two different wrong answers', () => {
    for (const item of scenario.quiz) expect(new Set([item.right, ...item.wrong]).size).toBe(3)
  })
})

describe('test bank', () => {
  it('has at least six distinct questions per skill', () => {
    for (const skill of SKILLS) expect(BANK.filter((q) => q.skill === skill).length).toBeGreaterThanOrEqual(6)
    expect(new Set(BANK.map((q) => q.q)).size).toBe(BANK.length)
    for (const item of BANK) expect(new Set([item.right, ...item.wrong]).size).toBe(3)
  })

  it('does not give the answer away by length', () => {
    const longest = BANK.filter((q) => q.wrong.every((w) => q.right.length > w.length)).length
    expect(longest / BANK.length).toBeLessThan(0.6)
  })
})

describe('gate', () => {
  it('logs refusals made by code', () => {
    const gate = makeGate({ tool: 't', guard: () => 'no', summary: () => '', approveLabel: () => '', done: () => '' })
    expect(gate.run({}, () => true)).toMatchObject({ outcome: 'refused', decided_by: 'code' })
  })
})
