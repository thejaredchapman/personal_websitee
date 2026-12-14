import { useState } from 'react'
import { BANK } from '../../../lab/bank'
import { SCENARIOS } from '../../../lab/scenarios'
import { PLAIN } from '../../../lab/plain'
import { Button } from './ui'

// The answers are read from the same place the tests use, so they cannot drift apart.
const ANSWERS = new Map([...BANK, ...SCENARIOS.flatMap((s) => s.quiz)].map((item) => [item.q, item.right]))

export default function Study({ onExit }) {
  const [topic, setTopic] = useState(null) // null shows every topic
  const shown = PLAIN.filter(([name]) => topic === null || name === topic)

  return (
    <>
      <div className="fdf-between">
        <h3>Study the answers</h3>
        <Button variant="ghost" onClick={onExit}>All scenarios</Button>
      </div>
      <p className="fdf-soft">No story and no score. Read each question and its answer in everyday words.</p>
      <div className="fdf-row">
        <Button active={topic === null} onClick={() => setTopic(null)}>Everything</Button>
        {PLAIN.map(([name]) => <Button key={name} active={topic === name} onClick={() => setTopic(name)}>{name}</Button>)}
      </div>
      {shown.map(([name, items]) => (
        <section key={name} className="fdf-stack" aria-label={name}>
          <p className="fdf-kicker">{name}</p>
          {items.map(([key, question, answer, why]) => (
            <article key={key} className="fdf-card">
              <p className="fdf-lede">{question}</p>
              <p><mark>{answer}</mark></p>
              <p className="fdf-soft">{why}</p>
              <details className="fdf-fine">
                <summary>Words used in the test</summary>
                <p>{key}</p>
                <p><strong>{ANSWERS.get(key)}</strong></p>
              </details>
            </article>
          ))}
        </section>
      ))}
    </>
  )
}
