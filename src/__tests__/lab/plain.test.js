import { describe, it, expect } from 'vitest'
import { PLAIN } from '../../lab/plain'
import { BANK } from '../../lab/bank'
import { SCENARIOS } from '../../lab/scenarios'

const all = [...BANK, ...SCENARIOS.flatMap((s) => s.quiz)]
const rows = PLAIN.flatMap(([, items]) => items)

describe('study page', () => {
  it('covers every test and quiz question exactly once', () => {
    expect(rows.map(([key]) => key).sort()).toEqual(all.map((item) => item.q).sort())
  })

  it('uses no technical words', () => {
    const jargon = /\b(agents?|models?|tools?|prompts?|code|API|batch|cach\w*|MCP|Bedrock|HIPAA|audit|logs?|pilot|demo|function|platform|verif\w*|LLM|tokens?)\b/i
    for (const [, ...plain] of rows) for (const text of plain) expect(text).not.toMatch(jargon)
  })
})
