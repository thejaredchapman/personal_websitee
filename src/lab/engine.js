// The lab's rules in JavaScript. lab/lab.py and lab/dates.py are the Python originals;
// both are tested against lab/cases.json so they cannot drift apart unnoticed.
export const TRACKING = {
  'BF-1001': { status: 'in transit', days_late: 0, eta: '2026-12-16' },
  'BF-1002': { status: 'delayed', days_late: 2, eta: null },
}
export const BILLING = {
  'BF-1001': { shipping_fee_usd: 42 },
  'BF-1002': { shipping_fee_usd: 84 },
}

const own = (table, key) => (Object.hasOwn(table, key) ? table[key] : undefined)
const text = (value) => (typeof value === 'string' && value.trim() ? value : null)
const money = (n) => `$${n.toFixed(2)}`

export function createLab() {
  const log = []
  const credited = {} // shipment ID -> cents already approved

  // Everything code can decide before a person is asked.
  function checkCredit(args = {}) {
    const shipmentId = text(args.shipment_id)
    const amount = args.amount_usd
    if (!shipmentId || !text(args.reason)) return { refusal: 'Refused: a shipment ID and a reason are required.' }
    if (typeof amount !== 'number') return { refusal: 'Refused: the amount must be a number.' }
    const tracking = own(TRACKING, shipmentId)
    const billing = own(BILLING, shipmentId)
    if (!tracking || !billing || tracking.days_late <= 1) {
      return { refusal: 'Refused: this shipment is not eligible for a credit.' }
    }
    const fee = billing.shipping_fee_usd
    if (!(amount > 0 && amount <= fee)) {
      return { refusal: 'Refused: the amount must be above 0 and no more than the shipping fee.' }
    }
    const cents = Math.round(amount * 100)
    if (cents < 1 || Math.abs(amount * 100 - cents) > 1e-6) {
      return { refusal: 'Refused: the amount must be in whole cents.' }
    }
    const used = own(credited, shipmentId) ?? 0
    const left = Math.round(fee * 100) - used
    if (cents > left) {
      return { refusal: `Refused: only ${money(left / 100)} of the ${money(fee)} shipping fee is left to credit.` }
    }
    return { shipmentId, cents, used, facts: { days_late: tracking.days_late, shipping_fee_usd: fee, credited_usd: used / 100 } }
  }

  function execute(name, args, approve) {
    if (name === 'get_tracking' || name === 'get_billing') {
      const record = own(name === 'get_tracking' ? TRACKING : BILLING, args.shipment_id)
      if (!record) return ['not_found', 'No shipment with that ID.']
      const extra = name === 'get_billing' ? { credited_usd: (own(credited, args.shipment_id) ?? 0) / 100 } : {}
      return ['ok', JSON.stringify({ ...record, ...extra })]
    }
    if (name === 'request_credit') {
      const check = checkCredit(args)
      if (check.refusal) return ['refused', check.refusal]
      const { shipmentId, cents, used, facts } = check
      // Only the value true approves. "no", "yes" and 1 are all truthy, and none of them count.
      if (approve(shipmentId, cents / 100, args.reason, facts) !== true) {
        return ['declined', 'The supervisor declined. No credit was issued.']
      }
      credited[shipmentId] = used + cents
      return ['approved', `Approved by supervisor: ${money(cents / 100)} credit (simulated).`]
    }
    return ['refused', `Unknown tool: ${name}`]
  }

  function runTool(name, args, approve = () => false) {
    const input = args && typeof args === 'object' ? { ...args } : {}
    const [outcome, result] = execute(name, input, approve)
    const decidedBy = { approved: 'supervisor', declined: 'supervisor', refused: 'code' }[outcome] ?? null
    const entry = { tool: name, input, outcome, decided_by: decidedBy, result }
    log.push(entry)
    return entry
  }

  return { runTool, checkCredit, log }
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const MONTH = '(?<month>jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)'
const DAY = '(?<day>\\d{1,2})(?:st|nd|rd|th)?'
const YEAR = '(?:,?\\s+(?<year>\\d{4}))?'
const CALENDAR = [
  /\b(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})\b/g,
  new RegExp(`\\b${MONTH}\\.?\\s+${DAY}\\b${YEAR}`, 'gi'),
  new RegExp(`\\b${DAY}\\s+(?:of\\s+)?${MONTH}\\b${YEAR}`, 'gi'),
  /\b(?<month>0?[1-9]|1[0-2])\/(?<day>0?[1-9]|[12]\d|3[01])(?:\/(?<year>\d{4}))?\b/g,
]
const RELATIVE = /\b(?:today|tonight|tomorrow|next week|this week|(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:in|within)\s+(?:\d+|a few|a|one|two|three)\s+(?:business\s+)?(?:hours?|days?|weeks?))\b/gi

const monthNumber = (m) => (/^\d+$/.test(m) ? Number(m) : MONTHS.indexOf(m.slice(0, 3).toLowerCase()) + 1)

// A pattern match, not an understanding of the sentence.
export function unsupportedDates(answer, known) {
  const parts = known.map((date) => date.split('-').map(Number))
  const flagged = []
  for (const pattern of CALENDAR) {
    for (const match of answer.matchAll(pattern)) {
      const { month, day, year } = match.groups
      const backed = parts.some(([y, m, d]) => m === monthNumber(month) && d === Number(day) && (!year || Number(year) === y))
      if (!backed) flagged.push([match.index, match[0]])
    }
  }
  for (const match of answer.matchAll(RELATIVE)) flagged.push([match.index, match[0]])
  return flagged.sort((a, b) => a[0] - b[0]).map(([, phrase]) => phrase)
}
