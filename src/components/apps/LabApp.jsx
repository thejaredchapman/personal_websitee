import { useState } from 'react'
import { SCENARIOS } from '../../lab/scenarios'
import Story from './lab/Story'
import SelfTest from './lab/SelfTest'
import Study from './lab/Study'
import Storybook from './lab/Storybook'
import { Button } from './lab/ui'
import './lab/lab.css'

const TABS = { brindlecask: '#2f5f8f', fernlight: '#1f7a63', oakspur: '#8a4b2a', marigold: '#9a6a00', bramblegate: '#6d4a8f' }

const JOURNEYS = [
  ['book', 'Read the storybook', 'Five places, one week, and your choices change how it ends.'],
  ['weeks', 'Live one week', 'Pick a customer and work from Monday to the Friday demo.'],
  ['study', 'Study the answers', 'Plain words, no story.'],
  ['test', 'Test yourself', 'Questions across five skills, with your score for each.'],
]

export default function LabApp() {
  const [view, setView] = useState(null) // null is the splash; else 'book', 'weeks', 'study', 'test' or a scenario ID
  const [run, setRun] = useState(0)
  const [results, setResults] = useState({}) // scenario ID -> best score of 5
  const [best, setBest] = useState(null)
  const [book, setBook] = useState({}) // tale ID -> choices made, kept while the window is open
  const scenario = SCENARIOS.find((s) => s.id === view)
  const home = () => setView(null)
  const weeks = () => setView('weeks')

  return (
    <div className={view === null ? 'fdf fdf-splash' : 'fdf'}>
      <div className="fdf-page">
        {view === null && (
          <>
            <h2>Which journey do you want to go on?</h2>
            <p>One customer, one vague ask, and a Friday that is coming fast.</p>
            {JOURNEYS.map(([id, name, about]) => (
              <button key={id} type="button" className="fdf-journey" onClick={() => setView(id)} aria-label={name}>
                <strong>{name}</strong>
                <span>{about}</span>
              </button>
            ))}
            <p className="fdf-small">All companies and people are fictional. Replies are scripted, no AI is called, and this has not been taught or piloted. Your answers stay in this window and are not sent or saved. Opening the lab may send me a short alert with nothing about you in it.</p>
          </>
        )}

        {view === 'weeks' && (
          <>
            <Button variant="ghost" onClick={home}>← All journeys</Button>
            <header className="fdf-stack">
              <p className="fdf-kicker">A week in sales engineering</p>
              <h2>Five days to Friday</h2>
              <p className="fdf-lede">A customer sends one vague line on Monday. You demo on Friday. What you ask, build and promise in between decides how it goes.</p>
            </header>
            {SCENARIOS.map((s) => (
              <section key={s.id} className="fdf-account" style={{ '--tab': TABS[s.id] }}>
                <span className="fdf-face" aria-hidden="true">{s.company[0]}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.company}</p>
                  <p className="fdf-fine">{`Teaches: ${s.teaches}`}</p>
                </div>
                <div className="fdf-action fdf-stack">
                  <Button onClick={() => setView(s.id)} aria-label={`Play ${s.company}`}>Play</Button>
                  {results[s.id] !== undefined && <span className="fdf-fine">{`Best: ${results[s.id]} of 5`}</span>}
                </div>
              </section>
            ))}
          </>
        )}

        {scenario && (
          <div style={{ '--tab': TABS[scenario.id] }}>
            <Story
              key={`${scenario.id}-${run}`}
              scenario={scenario}
              onExit={weeks}
              onRestart={() => setRun(run + 1)}
              onFinish={(score) => setResults((r) => ({ ...r, [scenario.id]: Math.max(score, r[scenario.id] ?? 0) }))}
            />
          </div>
        )}
        {view === 'book' && <Storybook book={book} setBook={setBook} onExit={home} />}
        {view === 'study' && <Study onExit={home} />}
        {view === 'test' && <SelfTest last={best} onExit={home} onFinish={(right, of) => setBest(`${right} of ${of}`)} />}
      </div>
    </div>
  )
}
