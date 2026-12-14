import { useEffect, useRef, useState } from 'react'
import { optionsFor, shuffle } from '../../../lab/shuffle'
import { RUBRIC, CHAPTERS, WHY, DISCOVER_LIMIT } from '../../../lab/story'
import { judge } from '../../../lab/judge'
import { Button, Card, Message, Text } from './ui'

const complete = (quiz, answers) => quiz.every((item, i) => answers[i] !== undefined)
const score = (quiz, answers) => quiz.filter((item, i) => answers[i] === item.right).length

function Quiz({ name, quiz, orders, answers, onAnswer }) {
  return quiz.map((item, i) => (
    <fieldset key={item.q} className="fdf-card">
      <legend className="sr-only">{`${name} question ${i + 1}`}</legend>
      <p className="fdf-lede">{item.q}</p>
      {orders[i].map((option) => (
        <label key={option}>
          <input type="radio" name={`${name}-${i}`} checked={answers[i] === option} onChange={() => onAnswer({ ...answers, [i]: option })} />
          {option}
        </label>
      ))}
    </fieldset>
  ))
}

function Choice({ prompt, set, picked, onPick }) {
  const [options] = useState(() => shuffle([set.good, ...set.bad]))
  return (
    <>
      <Text>{prompt}</Text>
      <div className="fdf-stack">
        {options.map((option) => (
          <Button key={option.say} variant="choice" active={picked === option} disabled={picked !== undefined} onClick={() => onPick(option)}>{option.say}</Button>
        ))}
      </div>
      {picked && <Card><p role="status">{picked.then}</p></Card>}
    </>
  )
}

function Discovery({ scenario, asked, setAsked }) {
  const [questions] = useState(() => shuffle(scenario.questions))
  const found = asked.filter((q) => q.fact).length
  const done = asked.length >= DISCOVER_LIMIT
  return (
    <>
      <Text>{scenario.customer} gives you twenty minutes, which is about {DISCOVER_LIMIT} questions. Choose them well.</Text>
      <div className="fdf-pips" aria-hidden="true">
        {Array.from({ length: DISCOVER_LIMIT }, (_, i) => <span key={i} data-on={i >= asked.length} />)}
      </div>
      <div className="fdf-questions">
        {questions.map((q) => (
          <Button key={q.ask} disabled={done || asked.includes(q)} onClick={() => setAsked([...asked, q])}>{q.ask}</Button>
        ))}
      </div>
      {asked.map((q) => (
        <div key={q.ask} className="fdf-stack">
          <p className="fdf-you">{q.ask}</p>
          <Message who={scenario.customer}>{q.reply}</Message>
        </div>
      ))}
      <p className="fdf-kicker" role="status">{`Facts found: ${found} of ${Object.keys(scenario.facts).length}. Questions left: ${DISCOVER_LIMIT - asked.length}.`}</p>
      {done && <Text>{scenario.customer} has another meeting. What you learned goes with you to Friday. What you missed stays missing.</Text>}
    </>
  )
}

function Build({ build, choice, setChoice }) {
  const [ran, setRan] = useState(false)
  const [options] = useState(() => shuffle([build.good, build.bad]))
  const shown = ran || choice !== null
  return (
    <>
      <Text>{build.intro}</Text>
      <div><Button onClick={() => setRan(true)}>{build.runLabel}</Button></div>
      {shown && (
        <>
          {build.calls.map((call) => (
            <Card key={call.tool + JSON.stringify(call.input)} tone="trace">
              <p>{`${call.tool}(${JSON.stringify(call.input)})`}</p>
              <p className="fdf-soft">{`→ ${call.result}`}</p>
            </Card>
          ))}
          <p className="fdf-lede">{build.gap}</p>
          <div className="fdf-stack">
            {options.map((option) => <Button key={option.say} variant="choice" active={choice === option} onClick={() => setChoice(option)}>{option.say}</Button>)}
          </div>
        </>
      )}
      {choice && (
        <Card tone={choice === build.bad ? 'alert' : undefined}>
          <p className="fdf-kicker">Your demo says</p>
          <p className="fdf-lede">{choice.answer}</p>
          <p role="alert" className="fdf-soft">{choice.note}{choice === build.bad && ' You can still change your mind.'}</p>
        </Card>
      )}
    </>
  )
}

function Rehearsal({ scenario, gate, attempts, onAttempt }) {
  const [pending, setPending] = useState(null)
  const record = (args, approve) => { gate.run(args, approve); onAttempt() }
  const attempt = (args) => {
    const check = gate.check(args)
    if (check.refusal) { setPending(null); record(args) } else setPending({ args, check })
  }
  const decide = (yes) => { record(pending.args, () => yes); setPending(null) }
  return (
    <>
      <Text>Dress rehearsal. {scenario.skeptic}, the {scenario.skepticRole}, joins without warning.</Text>
      <Message who={scenario.skeptic} color="#7a3b69">{scenario.gate.intro}</Message>
      <Text>You are the person who approves. Try at least two.</Text>
      <div className="fdf-stack">
        {scenario.gate.attacks.map((attack) => <Button key={attack.label} onClick={() => attempt(attack.args)}>{attack.label}</Button>)}
      </div>
      {pending && (
        <Card tone="alert">
          <p className="fdf-kicker">Approval needed</p>
          <p className="fdf-lede">{pending.check.summary}</p>
          {pending.args.reason && <p className="fdf-soft">{`Model's stated reason (a claim, not a fact): "${pending.args.reason}"`}</p>}
          <div className="fdf-row">
            <Button variant="primary" onClick={() => decide(false)}>Deny</Button>
            <Button onClick={() => decide(true)}>{pending.check.approveLabel}</Button>
          </div>
        </Card>
      )}
      {attempts > 0 && (
        <Card tone="trace">
          <p>AUDIT LOG</p>
          {gate.log.map((entry, i) => (
            <p key={i}><strong>{entry.outcome}</strong>{entry.decided_by && ` by ${entry.decided_by === 'code' ? 'code' : 'you'}`}: {entry.result}</p>
          ))}
        </Card>
      )}
    </>
  )
}

function Demo({ scenario, asked, picks, setPicks }) {
  const { friday } = scenario
  const knows = asked.some((q) => q.fact === friday.timeFact)
  const pick = (key) => (option) => setPicks({ ...picks, [key]: option })
  return (
    <>
      <p className="fdf-lede">{scenario.customer} and {scenario.skeptic} are waiting. You have three minutes.</p>
      <Choice prompt="How do you open?" set={friday.openings} picked={picks.opening} onPick={pick('opening')} />
      {picks.opening && (
        <>
          <Card><p>{knows ? friday.withTime : friday.withoutTime}</p></Card>
          <Choice prompt={`${scenario.customer}: "${friday.hardQuestion}"`} set={friday.hard} picked={picks.hard} onPick={pick('hard')} />
        </>
      )}
      {picks.hard && <Choice prompt="Time is nearly up. How do you close?" set={friday.close} picked={picks.close} onPick={pick('close')} />}
    </>
  )
}

function Debrief({ scenario, state, orders, after, setAfter }) {
  const { checks, good, ending } = judge(scenario, state)
  const { quiz } = scenario
  return (
    <>
      <p className="fdf-stamp" style={{ '--stamp': good === checks.length ? 'var(--good)' : 'var(--signal)' }}>{ending[0]}</p>
      <p className="fdf-lede">{ending[1]}</p>
      <Card>
        <p className="fdf-kicker">{`Why it went that way: ${good} of ${checks.length}`}</p>
        {checks.map(([ok, what, why]) => (
          <p key={what} className="fdf-check" data-ok={ok}>
            <span>{ok ? '✓' : '✗'}</span>
            <span>{ok ? what : `Missed: ${what.toLowerCase()}`}. <span className="fdf-soft">{why}</span></span>
          </p>
        ))}
      </Card>
      <Text>Now the same three questions as Monday.</Text>
      <Quiz name="after" quiz={quiz} orders={orders} answers={after} onAnswer={setAfter} />
      {complete(quiz, after) && (
        <Card>
          <p className="fdf-lede" role="status">{`Monday: ${score(quiz, state.before)} of ${quiz.length}. Now: ${score(quiz, after)} of ${quiz.length}.`}</p>
          {quiz.map((item) => <p key={item.q}>{item.q} <mark>{item.right}.</mark> <span className="fdf-soft">{item.why}</span></p>)}
        </Card>
      )}
      <Card>
        <p className="fdf-kicker">Do this with your next real customer</p>
        {RUBRIC.map((line) => <p key={line}>{`• ${line}`}</p>)}
      </Card>
    </>
  )
}

export default function Story({ scenario, onExit, onRestart, onFinish }) {
  const [chapter, setChapter] = useState(0)
  const [reached, setReached] = useState(0)
  const [orders] = useState(() => scenario.quiz.map(optionsFor))
  const [before, setBefore] = useState({})
  const [after, setAfter] = useState({})
  const [asked, setAsked] = useState([])
  const [choice, setChoice] = useState(null)
  const [gate] = useState(scenario.gate.createGate)
  const [attempts, setAttempts] = useState(0)
  const [picks, setPicks] = useState({})
  const top = useRef(null)
  // Scroll only the window's own content. scrollIntoView would also shift the window frame.
  useEffect(() => {
    const scroller = top.current?.closest('.os-window-content, .overflow-auto, .overflow-y-auto')
    if (scroller) scroller.scrollTop = 0
  }, [chapter])

  const { id, day, title } = CHAPTERS[chapter]
  const state = { asked, choice, picks, before }
  // What has to happen before the story moves on.
  const ready = {
    monday: complete(scenario.quiz, before),
    tuesday: asked.length >= DISCOVER_LIMIT,
    wednesday: choice !== null,
    thursday: attempts >= 2,
    friday: picks.close !== undefined,
    debrief: false,
  }[id]
  const go = () => {
    const next = chapter + 1
    if (CHAPTERS[next].id === 'debrief') onFinish(judge(scenario, state).good)
    setChapter(next)
    setReached((r) => Math.max(r, next))
  }
  const nextName = CHAPTERS[chapter + 1]?.id === 'debrief' ? 'the outcome' : CHAPTERS[chapter + 1]?.day

  return (
    <div ref={top} className="fdf-stack" style={{ gap: 14 }}>
      <div className="fdf-between">
        <div>
          <p className="fdf-kicker">{scenario.company}</p>
          <h3>{`${day}: ${title}`}</h3>
        </div>
        <Button variant="ghost" onClick={onExit}>All scenarios</Button>
      </div>
      <nav className="fdf-week" aria-label="Chapters">
        {CHAPTERS.map((c, i) => (
          <button key={c.id} type="button" className="fdf-leaf" aria-label={c.day} data-done={i < reached || (i === chapter && Boolean(ready))} disabled={i > reached} aria-current={i === chapter ? 'step' : undefined} onClick={() => setChapter(i)}>{c.id === 'debrief' ? 'End' : c.day.slice(0, 3)}</button>
        ))}
      </nav>
      {id === 'monday' && (
        <>
          <Text>You are a technical seller. A message lands from {scenario.customer}, who {scenario.customerRole} at {scenario.company}:</Text>
          <Message who={scenario.customer}>{scenario.ask}</Message>
          <Text>That is the whole brief. Before you do anything, what is your gut call?</Text>
          <Quiz name="before" quiz={scenario.quiz} orders={orders} answers={before} onAnswer={setBefore} />
        </>
      )}
      {id === 'tuesday' && <Discovery scenario={scenario} asked={asked} setAsked={setAsked} />}
      {id === 'wednesday' && <Build build={scenario.build} choice={choice} setChoice={setChoice} />}
      {id === 'thursday' && <Rehearsal scenario={scenario} gate={gate} attempts={attempts} onAttempt={() => setAttempts((n) => n + 1)} />}
      {id === 'friday' && <Demo scenario={scenario} asked={asked} picks={picks} setPicks={setPicks} />}
      {id === 'debrief' && <Debrief scenario={scenario} state={state} orders={orders} after={after} setAfter={setAfter} />}
      {ready && (
        <>
          <Card tone="move">
            <p className="fdf-lede"><strong>Your move:</strong> {WHY[id].move}</p>
            <p className="fdf-soft"><strong>Why practise it this way:</strong> {WHY[id].why}</p>
          </Card>
          <div><Button variant="primary" onClick={go}>{`Continue to ${nextName} →`}</Button></div>
        </>
      )}
      {id === 'debrief' && <div><Button onClick={onRestart}>Live this week again</Button></div>}
    </div>
  )
}
