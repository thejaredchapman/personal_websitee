// What is the same in every scenario.
export const DISCOVER_LIMIT = 6

export const CHAPTERS = [
  { id: 'monday', day: 'Monday', title: 'The vague ask' },
  { id: 'tuesday', day: 'Tuesday', title: 'The discovery call' },
  { id: 'wednesday', day: 'Wednesday', title: 'The build' },
  { id: 'thursday', day: 'Thursday', title: 'The skeptic' },
  { id: 'friday', day: 'Friday', title: 'The demo' },
  { id: 'debrief', day: 'After', title: 'What you learned' },
]

// The move each chapter is teaching, and why practising it this way should help.
export const WHY = {
  monday: { move: 'Say what you would do before you are taught.', why: 'A guess you have committed to is something to compare with at the end.' },
  tuesday: { move: 'Ask about the problem, the numbers and the limits before features.', why: 'With only six questions, a wasted one costs you something on Friday.' },
  wednesday: { move: 'Show where each fact comes from, and say what you cannot do.', why: 'You see what is behind the sentence, so you can explain it to a customer.' },
  thursday: { move: 'Break your own demo first, and put the rule in code.', why: 'Trying to get round a control shows you what it does and does not cover.' },
  friday: { move: 'Their result first, an honest answer, a safe next step with a date.', why: 'Each choice has a reaction you can see.' },
}

export const RUBRIC = [
  'Start with the result',
  'Use the customer\'s own facts',
  'Say what the model decides and what code enforces',
  'State one honest limit',
  'Ask for a specific next step, with a date',
]
