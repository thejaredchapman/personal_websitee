import { useState } from 'react'
import { BANK, SKILLS } from '../../../lab/bank'
import { optionsFor, shuffle } from '../../../lab/shuffle'
import { Button, Card } from './ui'

const deal = (items) => shuffle(items).map((item) => ({ ...item, options: optionsFor(item) }))

export default function SelfTest({ last, onExit, onFinish }) {
  const [round, setRound] = useState(null) // { items, index, picks }

  const start = (items) => setRound({ items: deal(items), index: 0, picks: [] })

  if (!round) {
    return (
      <>
        <p className="fdf-kicker">No hints</p>
        <h3>Test yourself</h3>
        {last && <p className="fdf-soft">{`Last score: ${last}`}</p>}
        <p>{`One question at a time, no hints. You see why after each answer. There are ${BANK.length} questions across ${SKILLS.length} skills.`}</p>
        <div className="fdf-row">
          <Button variant="primary" onClick={() => start(shuffle(BANK).slice(0, 10))}>Quick test: 10 questions</Button>
          <Button onClick={() => start(BANK)}>{`Full test: all ${BANK.length}`}</Button>
          {SKILLS.map((skill) => <Button key={skill} onClick={() => start(BANK.filter((item) => item.skill === skill))}>{`Practise: ${skill}`}</Button>)}
          <Button variant="ghost" onClick={onExit}>All journeys</Button>
        </div>
      </>
    )
  }

  const { items, index, picks } = round
  const item = items[index]

  if (!item) {
    const missed = items.filter((it, i) => picks[i] !== it.right)
    const right = items.length - missed.length
    return (
      <>
        <h3 role="status">{`You scored ${right} of ${items.length}`}</h3>
        <Card>
          {SKILLS.filter((skill) => items.some((it) => it.skill === skill)).map((skill) => {
            const inSkill = items.filter((it) => it.skill === skill)
            return <p key={skill}>{`${skill}: ${inSkill.filter((it) => !missed.includes(it)).length} of ${inSkill.length}`}</p>
          })}
        </Card>
        {missed.map((it) => (
          <Card key={it.q}>
            <p className="fdf-lede">{it.q}</p>
            <p><mark>{it.right}.</mark> <span className="fdf-soft">{it.why}</span></p>
          </Card>
        ))}
        <div className="fdf-row">
          {missed.length > 0 && <Button variant="primary" onClick={() => start(missed)}>{`Retry the ${missed.length} you missed`}</Button>}
          <Button onClick={() => setRound(null)}>Choose another test</Button>
          <Button onClick={onExit}>All journeys</Button>
        </div>
      </>
    )
  }

  const picked = picks[index]
  const answer = (option) => setRound({ ...round, picks: [...picks, option] })
  const next = () => {
    if (index + 1 === items.length) onFinish(items.filter((it, i) => picks[i] === it.right).length, items.length)
    setRound({ ...round, index: index + 1 })
  }

  return (
    <>
      <p className="fdf-kicker">{`Question ${index + 1} of ${items.length} · ${item.skill}`}</p>
      <div className="fdf-bar" aria-hidden="true"><span style={{ width: `${((index + (picked === undefined ? 0 : 1)) / items.length) * 100}%` }} /></div>
      <h3>{item.q}</h3>
      <div className="fdf-stack">
        {item.options.map((option) => (
          <Button
            key={option}
            variant="choice"
            disabled={picked !== undefined}
            state={picked === undefined ? undefined : option === item.right ? 'right' : option === picked ? 'wrong' : undefined}
            onClick={() => answer(option)}
          >{option}</Button>
        ))}
      </div>
      {picked !== undefined && (
        <Card tone={picked === item.right ? 'move' : 'alert'}>
          <p role="status" className="fdf-lede">{picked === item.right ? 'Correct.' : `Not quite. Better: ${item.right}`}</p>
          <p className="fdf-soft">{item.why}</p>
        </Card>
      )}
      <div className="fdf-row">
        {picked !== undefined && <Button variant="primary" onClick={next}>{index + 1 === items.length ? 'See your score' : 'Next question'}</Button>}
        <Button variant="ghost" onClick={() => setRound(null)}>Stop</Button>
      </div>
    </>
  )
}
