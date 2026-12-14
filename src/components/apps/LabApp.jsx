import { useState } from 'react'
import { SCENARIOS } from '../../lab/scenarios'
import Story from './lab/Story'
import SelfTest from './lab/SelfTest'
import Study from './lab/Study'
import { Button } from './lab/ui'
import './lab/lab.css'

const TABS = { brindlecask: '#2f5f8f', fernlight: '#1f7a63', oakspur: '#8a4b2a', marigold: '#9a6a00', bramblegate: '#6d4a8f' }

export default function LabApp() {
  const [view, setView] = useState(null) // null, 'study', 'test' or a scenario ID
  const [run, setRun] = useState(0)
  const [results, setResults] = useState({}) // scenario ID -> best score of 5
  const [best, setBest] = useState(null)
  const scenario = SCENARIOS.find((s) => s.id === view)
  const home = () => setView(null)

  return (
    <div className="fdf">
      <div className="fdf-page">
        {view === null && (
          <>
            <header className="fdf-stack">
              <p className="fdf-kicker">A week in sales engineering</p>
              <h2>Five days to Friday</h2>
              <p className="fdf-lede">A customer sends one vague line on Monday. You demo on Friday. What you ask, build and promise in between decides how it goes.</p>
              <p className="fdf-fine">All companies and people are fictional. Replies are scripted, no AI is called, and this has not been taught or piloted.</p>
            </header>
            <div className="fdf-row">
              <Button variant="primary" onClick={() => setView('study')}>Study the answers</Button>
              <span className="fdf-fine">Plain words, no story.</span>
            </div>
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
            <section className="fdf-exam">
              <h3>Test yourself</h3>
              <p className="fdf-fine">Freshly worded questions across five skills, with your score for each.</p>
              <div className="fdf-row">
                <Button onClick={() => setView('test')}>Start a test</Button>
                {best && <span className="fdf-fine">{`Last score: ${best}`}</span>}
              </div>
            </section>
            <p className="fdf-fine">Your answers and scores stay in this window. The lab does not send or save them.</p>
          </>
        )}

        {scenario && (
          <div style={{ '--tab': TABS[scenario.id] }}>
            <Story
              key={`${scenario.id}-${run}`}
              scenario={scenario}
              onExit={home}
              onRestart={() => setRun(run + 1)}
              onFinish={(score) => setResults((r) => ({ ...r, [scenario.id]: Math.max(score, r[scenario.id] ?? 0) }))}
            />
          </div>
        )}
        {view === 'study' && <Study onExit={home} />}
        {view === 'test' && <SelfTest onExit={home} onFinish={(right, of) => setBest(`${right} of ${of}`)} />}
      </div>
    </div>
  )
}
