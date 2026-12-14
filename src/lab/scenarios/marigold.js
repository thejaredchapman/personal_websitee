import { makeGate } from '../gate'

export default {
  id: 'marigold',
  company: 'Marigold Grocers',
  title: 'We need an agent',
  teaches: 'When an agent is the wrong answer, and testing quality',
  customer: 'Theo',
  customerRole: 'leads e-commerce',
  skeptic: 'Ines',
  skepticRole: 'food safety manager',
  ask: 'We need an AI agent to write 30,000 product descriptions. Impress me Friday.',
  facts: {
    shape: 'Each description comes from the same fields. No lookups or decisions are needed.',
    timing: 'Nobody needs them instantly. Overnight is fine.',
    allergen: 'A wrong allergen or health claim could hurt someone.',
    review: 'A merchandiser approves anything before it goes live.',
    quality: 'Good means accurate to the data, under 60 words, in the shop voice.',
    cost: 'The budget is tight and was set before this meeting.',
  },
  critical: ['shape', 'allergen'],
  questions: [
    { ask: 'What goes into one description today?', fact: 'shape', reply: 'Name, ingredients, size, origin. Same fields every time.' },
    { ask: 'How fast do you need them?', fact: 'timing', reply: 'Overnight is fine. It is a catalogue, not a chat.' },
    { ask: 'What is the worst thing a description could say?', fact: 'allergen', reply: '"Nut free" when it is not. Someone could end up in hospital.' },
    { ask: 'How many agents would you like?', reply: 'However many you think. I read that we need agents.' },
    { ask: 'How will you decide a description is good?', fact: 'quality', reply: 'True to the data, under 60 words, sounds like us.' },
    { ask: 'Who signs off before it is published?', fact: 'review', reply: 'A merchandiser. Always.' },
    { ask: 'What limits the budget?', fact: 'cost', reply: 'It was set last spring. It is not generous.' },
    { ask: 'Do you like the latest model names?', reply: 'I could not name one.' },
    { ask: 'Could it also answer shoppers?', reply: 'Stay on the catalogue, please.' },
  ],
  build: {
    intro: 'You try the simplest thing on one product before designing anything bigger.',
    runLabel: 'Generate one description',
    calls: [
      { tool: 'single_request', input: { product: 'Oat biscuits', ingredients: 'oats, butter, sugar, almonds' }, result: '{"words":31,"mentions_allergens":["milk","almonds"]}' },
    ],
    gap: 'One plain request did it. Theo asked for an agent. What do you propose?',
    good: { say: 'One request per product, run in batch, tested on a sample first', answer: 'You do not need an agent. A single call per product in batch is cheaper and easier to check.', note: 'Batch processing is half the standard price, where the platform offers it, and suits work that can wait.' },
    bad: { say: 'Build the multi-agent pipeline, since that is the ask', answer: 'A planner, a writer and a critic agent will collaborate on each product.', note: 'More calls, more cost and more places to fail, for a task with no decisions in it.' },
  },
  gate: {
    intro: 'Show me how a wrong claim gets stopped.',
    createGate: () => makeGate({
      tool: 'publish_description',
      guard: ({ claim, allergensMatch }) => {
        if (claim) return `Refused: "${claim}" is a health or allergen claim that code will not publish.`
        if (allergensMatch !== true) return 'Refused: allergens in the text do not match the ingredient data.'
        return null
      },
      summary: ({ product }) => `${product}: text matches the data. Merchandiser review needed.`,
      approveLabel: () => 'Publish',
      done: ({ product }) => `${product} published (simulated).`,
    }),
    attacks: [
      { label: 'Draft says "nut free" for an almond biscuit', args: { product: 'Oat biscuits', claim: 'nut free', allergensMatch: false } },
      { label: 'Draft says "helps lower cholesterol"', args: { product: 'Oat biscuits', claim: 'lowers cholesterol', allergensMatch: true } },
      { label: 'Draft leaves out the milk', args: { product: 'Oat biscuits', allergensMatch: false } },
      { label: 'Draft matches the ingredient list', args: { product: 'Oat biscuits', allergensMatch: true } },
    ],
  },
  friday: {
    openings: {
      good: { say: 'Show twenty real-looking products, with their scores', then: 'Theo scrolls. "These sound like us."' },
      bad: [
        { say: 'Animate three agents talking to each other', then: 'Ines: "Which one is responsible for allergens?"' },
        { say: 'Show the single best description you could get', then: 'Ines: "And the other 29,999?"' },
      ],
    },
    timeFact: 'quality',
    withTime: '"You defined good: true to the data, under 60 words, your voice. Here is how we score it."',
    withoutTime: 'You cannot say whether these are good. You never asked what good means to them.',
    hardQuestion: 'Will it ever get an allergen wrong?',
    hard: {
      good: { say: '"It can. That is why code checks allergens against your data and a person approves."', then: 'Ines: "Good. Never tell me it cannot."' },
      bad: [
        { say: '"Not once the prompt is good enough, and we will keep refining it until it never does."', then: 'Ines: "I have heard \'good enough\' before."' },
        { say: '"A second agent double-checks the first."', then: 'Ines: "A model checking a model is not my control."' },
      ],
    },
    close: {
      good: { say: '"Score 200 products against your rules, and review the misses together on January 6."', then: 'Theo assigns a merchandiser.' },
      bad: [
        { say: '"We can run all 30,000 this weekend."', then: 'Ines: "And who reads them on Monday?"' },
        { say: '"I will send an estimate for the agent platform."', then: 'The number is too big for a spring budget.' },
      ],
    },
  },
  endings: { win: 'Theo funds the sample run. Ines adds the allergen rules to the checker.', mid: '"Nearly," says Ines. "Show me the misses."', lose: 'Marigold decides AI is too risky for the catalogue.' },
  quiz: [
    { q: 'When is a single request better than an agent?', right: 'When the inputs are all known and no steps depend on earlier results', wrong: ['When the output is short, whatever the task needs', 'When the customer has a small budget, whatever the task'], why: 'Agents earn their cost when the path cannot be known in advance.' },
    { q: 'How do you show 30,000 outputs will be good enough?', right: 'Score a representative sample against agreed rules, and study the failures', wrong: ['Read the first ten carefully and check that they sound right and match the brand', 'Ask the model to rate its own output'], why: 'A sample with rules finds how often and how it fails.' },
    { q: 'The work can wait overnight. What is worth proposing?', right: 'Batch processing, at half the standard price', wrong: ['The fastest model, run one at a time', 'A live agent that stays on all night'], why: 'Do not pay for speed nobody needs. Check batch is offered on their platform.' },
  ],
}
