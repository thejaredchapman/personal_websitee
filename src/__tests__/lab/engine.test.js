import { describe, it, expect } from 'vitest'
import cases from '../../../lab/cases.json'
import { createLab, unsupportedDates } from '../../lab/engine'

describe('lab credit rules (shared cases)', () => {
  it.each(cases.credit_cases)('$name', ({ steps }) => {
    const lab = createLab()
    for (const step of steps) {
      expect(lab.runTool('request_credit', step.args, () => step.supervisor).outcome).toBe(step.outcome)
    }
  })

  it.each(['no', 'yes', 1, [false], null])('does not treat %j as approval', (answer) => {
    const entry = createLab().runTool('request_credit', { shipment_id: 'BF-1002', amount_usd: 84, reason: 'late' }, () => answer)
    expect(entry.outcome).toBe('declined')
  })

  it('does not find shipments on the object prototype', () => {
    expect(createLab().runTool('get_tracking', { shipment_id: 'constructor' }).outcome).toBe('not_found')
  })
})

describe('lab date check (shared cases)', () => {
  it.each(cases.date_cases)('$name', ({ answer, known, flagged }) => {
    expect(unsupportedDates(answer, known)).toEqual(flagged)
  })
})
