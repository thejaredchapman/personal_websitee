import { useEffect, useRef, useState } from 'react'
import { TALES } from '../../../lab/storybook'
import { finished, results, retell, rumour, weather } from '../../../lab/book'
import Scene from './Scene'
import './storybook.css'

const WEATHER = { dawn: 'Not yet visited', bright: 'Sunny', cloudy: 'Cloudy', stormy: 'Stormy' }

function Shelf({ book, onOpen, onTell }) {
  const done = TALES.filter((t) => finished(t, book[t.id])).length
  return (
    <>
      <header className="book-cover">
        <h2>Five Fridays</h2>
        <p>You are the new developer in town. Five places are waiting for you, all in the same week.</p>
        <p>Read them in any order. Leave one halfway and visit another. What you do changes their weather.</p>
      </header>
      {TALES.map((tale) => {
        const picks = book[tale.id] ?? []
        const sky = weather(tale, picks)
        return (
          <button key={tale.id} type="button" className="book-door" data-tale={tale.id} onClick={() => onOpen(tale.id)} aria-label={`Open ${tale.title}`}>
            <Scene id={tale.id} sky={sky} label={`${tale.company}, ${WEATHER[sky].toLowerCase()}`} />
            <span className="book-door-text">
              <strong>{tale.title}</strong>
              <span>{tale.company}</span>
              <span className="book-chip">{finished(tale, picks) ? `Told · ${WEATHER[sky]}` : picks.length ? `Page ${picks.length + 1} of ${tale.pages.length} · ${WEATHER[sky]}` : 'Begin'}</span>
            </span>
          </button>
        )
      })}
      {done > 0 && <button type="button" className="book-choice" onClick={onTell}>{done === TALES.length ? 'Tell the story of my week' : 'Tell my story so far'}</button>}
    </>
  )
}

function Tale({ tale, book, onPick, onAgain, onShelf, onTell }) {
  const picks = book[tale.id] ?? []
  const [page, setPage] = useState(Math.min(picks.length, tale.pages.length - 1))
  const [closed, setClosed] = useState(finished(tale, picks))
  const top = useRef(null)
  useEffect(() => {
    const box = top.current?.closest('.os-window-content, .overflow-auto, .overflow-y-auto')
    if (box) box.scrollTop = 0
  }, [page, closed])

  const sky = weather(tale, picks)
  const here = tale.pages[page]
  const picked = picks[page] === undefined ? null : here.choices[picks[page]]
  const before = page > 0 ? tale.pages[page - 1].after[results(tale, picks)[page - 1] ? 0 : 1] : null
  const word = page === tale.pages.length - 1 ? rumour(TALES, book, tale) : null

  return (
    <article ref={top} className="book-page" data-tale={tale.id}>
      <button type="button" className="book-back" onClick={onShelf}>← All five places</button>
      <Scene id={tale.id} sky={sky} label={`${tale.company}, ${WEATHER[sky].toLowerCase()}`} />
      {closed ? (
        <div className="book-text">
          <p className="book-day">The end of this tale</p>
          <h3>{tale.title}</h3>
          <p>{tale.endings[sky]}</p>
          <button type="button" className="book-choice" onClick={onShelf}>Visit another place</button>
          <button type="button" className="book-choice" onClick={onTell}>Tell my story so far</button>
          <button type="button" className="book-back" onClick={() => { onAgain(); setPage(0); setClosed(false) }}>Live this week differently</button>
        </div>
      ) : (
        <div className="book-text">
          <p className="book-day">{`${here.day} · ${tale.company}`}</p>
          <h3>{tale.title}</h3>
          <p className="book-people">{`With ${tale.people}`}</p>
          {before && <p>{before}</p>}
          {word && <p className="book-rumour">{word}</p>}
          <p className="book-prose">{here.text}</p>
          {!picked && here.choices.map((choice, n) => (
            <button key={choice.label} type="button" className="book-choice" onClick={() => onPick(n)}>{choice.label}</button>
          ))}
          <div role="status" aria-live="polite">
            {picked && (
              <div className="book-then">
                <p className="book-you">{picked.label}</p>
                <p>{picked.then}</p>
              </div>
            )}
          </div>
          {picked && <button type="button" className="book-choice book-turn" onClick={() => (page === tale.pages.length - 1 ? setClosed(true) : setPage(page + 1))}>Turn the page</button>}
        </div>
      )}
    </article>
  )
}

function Telling({ book, onShelf }) {
  const told = TALES.filter((t) => finished(t, book[t.id])).map((t) => ({ id: t.id, ...retell(t, book[t.id]) }))
  const [copied, setCopied] = useState('')
  const text = told.map((t) => `${t.title} (${t.company})\n${t.story} ${t.ending}\nWhat stayed with me: ${t.moral}`).join('\n\n')
  const copy = () => Promise.resolve(navigator.clipboard?.writeText(text) ?? Promise.reject(new Error('no clipboard')))
    .then(() => setCopied('Copied. Tell it in your own words.'), () => setCopied('Could not copy. Press and hold the text to select it.'))

  return (
    <article className="book-page">
      <button type="button" className="book-back" onClick={onShelf}>← All five places</button>
      <h3 className="book-title">{told.length === TALES.length ? 'The story of your week' : 'Your story so far'}</h3>
      <p>This is what happened, in your voice. It is yours to tell someone.</p>
      {told.map((t) => (
        <section key={t.id} className="book-text" data-tale={t.id}>
          <Scene id={t.id} sky={t.weather} label={`${t.company}, ${WEATHER[t.weather].toLowerCase()}`} />
          <h3>{t.title}</h3>
          <p className="book-prose">{`${t.story} ${t.ending}`}</p>
          <p className="book-rumour">{`What stayed with me: ${t.moral}`}</p>
        </section>
      ))}
      <button type="button" className="book-choice" onClick={copy}>Copy my story</button>
      <p role="status">{copied}</p>
    </article>
  )
}

export default function Storybook({ book, setBook, onExit }) {
  const [view, setView] = useState(null) // null is the shelf, 'telling', or a tale ID
  const tale = TALES.find((t) => t.id === view)
  const shelf = () => setView(null)

  return (
    <div className="book">
      {view === null && (
        <>
          <button type="button" className="book-back" onClick={onExit}>← All journeys</button>
          <Shelf book={book} onOpen={setView} onTell={() => setView('telling')} />
          <p className="book-fine">All places and people are made up. No AI is called and nothing you choose is sent or saved.</p>
        </>
      )}
      {tale && (
        <Tale
          key={tale.id}
          tale={tale}
          book={book}
          onShelf={shelf}
          onTell={() => setView('telling')}
          onPick={(n) => setBook((b) => ({ ...b, [tale.id]: [...(b[tale.id] ?? []), n] }))}
          onAgain={() => setBook((b) => ({ ...b, [tale.id]: [] }))}
        />
      )}
      {view === 'telling' && <Telling book={book} onShelf={shelf} />}
    </div>
  )
}
