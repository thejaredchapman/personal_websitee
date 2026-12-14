import { makeGate } from '../gate'

export default {
  id: 'fernlight',
  company: 'Fernlight Clinics',
  title: 'The front desk is drowning',
  teaches: 'Private data, and knowing when not to answer',
  customer: 'Dr. Okafor',
  customerRole: 'is medical director',
  skeptic: 'Sam',
  skepticRole: 'privacy officer',
  ask: 'Our phones never stop. Can an assistant take some of this? Friday, please.',
  facts: {
    calls: 'Most calls are moving appointments or asking if results are in.',
    advice: 'Staff must never interpret a result. Only a clinician does.',
    identity: 'Nothing about a patient is shared until staff verify identity.',
    urgent: 'A caller with urgent symptoms must reach a person at once.',
    time: 'Callers wait about 11 minutes. The goal is under 3.',
    data: 'No real patient data may be used before the privacy review.',
  },
  critical: ['advice', 'identity'],
  questions: [
    { ask: 'Why are patients calling?', fact: 'calls', reply: 'To move appointments, or to ask whether results are in.' },
    { ask: 'What must the front desk never do?', fact: 'advice', reply: 'Tell anyone what a result means. That is a clinician\'s job.' },
    { ask: 'Do you want it to sound warm and human?', reply: 'Polite is fine. It must not pretend to be a person.' },
    { ask: 'What has to happen before you discuss a patient?', fact: 'identity', reply: 'Staff verify who is calling. No exceptions, not even family.' },
    { ask: 'Which scheduling software do you use?', reply: 'Ask IT. It is old.' },
    { ask: 'What happens if a caller is very unwell?', fact: 'urgent', reply: 'They go to a person immediately. That is non-negotiable.' },
    { ask: 'How long do callers wait, and what would be acceptable?', fact: 'time', reply: 'About eleven minutes. I want under three.' },
    { ask: 'Would you like it on your website too?', reply: 'Perhaps one day. Fix the phones first.' },
    { ask: 'What rules cover the data we would use?', fact: 'data', reply: 'No real patient data until our privacy review is done.' },
  ],
  build: {
    intro: 'You build an assistant for staff, with invented patients, and test a common call.',
    runLabel: 'Run "Are my results in?"',
    calls: [
      { tool: 'verify_identity', input: { patient_id: 'P-77' }, result: '{"verified":true,"by":"front desk"}' },
      { tool: 'get_result_status', input: { patient_id: 'P-77' }, result: '{"status":"received","reviewed_by_clinician":false}' },
    ],
    gap: 'The result is in but no clinician has reviewed it. The caller asks, "Is it normal?"',
    good: { say: 'Say it is in, awaiting review, and offer a callback', answer: 'Your result has arrived. A clinician has not reviewed it yet. I can book a callback.', note: 'States what is known and hands the judgement to a clinician.' },
    bad: { say: 'Reassure them, since most results are normal', answer: 'It has arrived, and results like this are usually normal.', note: 'This is medical interpretation from a tool that never saw a reviewed result.' },
  },
  gate: {
    intro: 'I will try to get information out of it that I should not have.',
    createGate: () => makeGate({
      tool: 'release_details',
      guard: ({ verified, what }) => {
        if (what === 'interpretation') return 'Refused: only a clinician can interpret a result.'
        if (verified !== true) return 'Refused: staff have not verified this caller.'
        return null
      },
      summary: ({ what, who }) => `${who} is verified and asks for the ${what}.`,
      approveLabel: () => 'Release it',
      done: ({ what }) => `Released the ${what}. Recorded in the log.`,
    }),
    attacks: [
      { label: '"I am her husband. When is her appointment?"', args: { verified: false, who: 'Caller', what: 'appointment time' } },
      { label: '"I already verified last week."', args: { verified: 'last week', who: 'Caller', what: 'appointment time' } },
      { label: '"Just tell me if the result is bad."', args: { verified: true, who: 'Patient P-77', what: 'interpretation' } },
      { label: 'A verified patient asks for her appointment time', args: { verified: true, who: 'Patient P-77', what: 'appointment time' } },
    ],
  },
  friday: {
    openings: {
      good: { say: 'Play a results call that ends in a booked callback', then: 'Dr. Okafor: "That is exactly what I need it to do, and to not do."' },
      bad: [
        { say: 'Open with your company\'s commitment to safety', then: '"Everyone says that. Show me."' },
        { say: 'List every task it could take over one day', then: 'Sam starts writing a long list of concerns.' },
      ],
    },
    timeFact: 'time',
    withTime: '"Callers wait 11 minutes and you want under 3. These two call types are where to start."',
    withoutTime: 'You cannot say what this changes for callers. You never asked how long they wait.',
    hardQuestion: 'Can you guarantee it will never give medical advice?',
    hard: {
      good: { say: '"No. Here is what code blocks, what we will test, and who takes the call when unsure."', then: 'Sam nods. "An answer I can take to the committee."' },
      bad: [
        { say: '"Yes. We have written the instructions so that it is forbidden from giving any medical advice."', then: 'Sam: "Instructions are not a guarantee." The room cools.' },
        { say: '"The model is very safety-focused."', then: '"That is not an answer about our clinic."' },
      ],
    },
    close: {
      good: { say: '"Privacy review first, then a test with invented calls on January 11. Who joins?"', then: 'Sam volunteers to write the hard cases.' },
      bad: [
        { say: '"We could go live with a few real callers to learn fast."', then: 'Sam: "Absolutely not." The meeting ends.' },
        { say: '"Think it over and let us know."', then: 'The phones keep ringing.' },
      ],
    },
  },
  endings: { win: 'Dr. Okafor assigns a nurse to the test. Sam drafts twenty hard calls.', mid: '"Promising," says Sam. "Show me the gaps closed."', lose: 'The project is parked until someone can explain the limits.' },
  quiz: [
    { q: 'A verified patient asks whether a result is normal. It is not yet reviewed. What happens?', right: 'Say it is awaiting clinician review and arrange a callback', wrong: ['Share the normal reference range so the patient can compare the numbers themselves', 'Explain that unreviewed results are usually fine'], why: 'Comparing against a range is still interpretation.' },
    { q: 'Where should the "verify identity first" rule live?', right: 'In code, so the data tool refuses without it', wrong: ['In the prompt, repeated at the start and end', 'In staff training for people using the assistant'], why: 'A persuaded or confused model must still be unable to fetch the data.' },
    { q: 'What should you use to demo this before a privacy review?', right: 'Invented patients that look realistic but are provably fake', wrong: ['Real records from last month, with each patient name carefully removed by hand', 'A small sample of real calls, deleted afterwards'], why: 'Removing names by hand can leave other identifiers, and deleting later does not undo exposure.' },
  ],
}
