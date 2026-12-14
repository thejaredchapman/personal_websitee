// Sends the site owner a phone notification when someone opens the hidden lab.
// Set NTFY_TOPIC in Vercel to turn it on. The topic stays here, on the server,
// because anyone who knows it can send messages to it.
const QUIET_MS = 10 * 60 * 1000 // at most one alert per server instance in this time
let lastSent = 0

export default async function handler(req, res) {
  const done = (status) => { res.statusCode = status; res.end() }
  if (req.method !== 'POST') return done(405)

  const topic = process.env.NTFY_TOPIC
  if (!topic || !/^[\w-]{1,64}$/.test(topic)) return done(204)
  if (Date.now() - lastSent < QUIET_MS) return done(204)
  lastSent = Date.now()

  // Nothing about the visitor is included, and nothing from the request is read.
  const where = process.env.VERCEL_ENV === 'production' ? 'your live site' : 'a preview of your site'
  try {
    const sent = await fetch(`https://ntfy.sh/${topic}`, {
      method: 'POST',
      headers: { Title: 'Someone opened the lab' },
      body: `The hidden lab was just opened on ${where}.`,
      signal: AbortSignal.timeout(3000),
    })
    if (!sent.ok) console.error('Lab alert failed with status', sent.status)
  } catch {
    console.error('Lab alert could not be sent') // no details: they could include the topic
  }
  return done(204)
}
