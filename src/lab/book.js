// What the reader's choices add up to. A choice list is one index per page read.
export const results = (tale, picks = []) => picks.map((n, i) => tale.pages[i].choices[n].good)

export function weather(tale, picks = []) {
  const read = results(tale, picks)
  if (read.length === 0) return 'dawn'
  const score = read.filter(Boolean).length / read.length
  return score > 0.7 ? 'bright' : score >= 0.5 ? 'cloudy' : 'stormy'
}

export const finished = (tale, picks = []) => picks.length === tale.pages.length

// Word travels: on a Friday page, what you said at another business arrives first.
export function rumour(tales, book, tale) {
  const last = tale.pages.length - 1
  const other = tales.find((t) => t.id !== tale.id && finished(t, book[t.id]))
  if (!other) return null
  return results(other, book[other.id])[last]
    ? `${tale.skeptic} has a friend at ${other.company}, and heard you were straight with them.`
    : `${tale.skeptic} has a friend at ${other.company}, and heard you make big promises.`
}

export function retell(tale, picks) {
  return {
    title: tale.title,
    company: tale.company,
    weather: weather(tale, picks),
    story: picks.map((n, i) => tale.pages[i].choices[n].told).join(' '),
    ending: tale.endings[weather(tale, picks)],
    moral: tale.moral[results(tale, picks).every(Boolean) ? 0 : 1],
  }
}
