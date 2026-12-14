// The code that stands between the model and anything that changes something.
// guard(args, approved) returns why it is refused, or null to ask a person.
export function makeGate({ tool, guard, summary, approveLabel, done }) {
  const log = []
  const approved = [] // args a person already said yes to

  const record = (input, outcome, decidedBy, result) => {
    const entry = { tool, input, outcome, decided_by: decidedBy, result }
    log.push(entry)
    return entry
  }

  return {
    log,
    check(args) {
      const refusal = guard(args, approved)
      return refusal ? { refusal } : { summary: summary(args), approveLabel: approveLabel(args) }
    },
    run(args, approve = () => false) {
      const refusal = guard(args, approved)
      if (refusal) return record(args, 'refused', 'code', refusal)
      // Only the value true approves.
      if (approve(args) !== true) return record(args, 'declined', 'supervisor', 'A person declined. Nothing changed.')
      approved.push(args)
      return record(args, 'approved', 'supervisor', done(args))
    },
  }
}
