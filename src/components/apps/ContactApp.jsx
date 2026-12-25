import { useState } from 'react'
import { socials, BOOKING_URL } from '../../content/contact'

function ContactApp() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const subject = encodeURIComponent(data.get('subject') || 'Hello from JaredOS')
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
    window.open(`mailto:thejaredchapman@gmail.com?subject=${subject}&body=${body}`, '_self')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <div className="p-6 max-[768px]:p-4">
      <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Contact</h2>
      <p className="text-sm mb-5" style={{ color: 'var(--text-tertiary)' }}>Get in touch</p>

      <div className="grid grid-cols-2 gap-6 max-[768px]:grid-cols-1">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            name="name"
            placeholder="Name"
            required
            className="py-2 px-3 rounded-lg border text-sm bg-transparent outline-none transition-colors focus:border-[var(--accent-400)]"
            style={{ borderColor: 'var(--border-light)', color: 'var(--text-primary)' }}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="py-2 px-3 rounded-lg border text-sm bg-transparent outline-none transition-colors focus:border-[var(--accent-400)]"
            style={{ borderColor: 'var(--border-light)', color: 'var(--text-primary)' }}
          />
          <input
            name="subject"
            placeholder="Subject"
            className="py-2 px-3 rounded-lg border text-sm bg-transparent outline-none transition-colors focus:border-[var(--accent-400)]"
            style={{ borderColor: 'var(--border-light)', color: 'var(--text-primary)' }}
          />
          <textarea
            name="message"
            placeholder="Message"
            required
            rows={4}
            className="py-2 px-3 rounded-lg border text-sm bg-transparent outline-none resize-none transition-colors focus:border-[var(--accent-400)]"
            style={{ borderColor: 'var(--border-light)', color: 'var(--text-primary)' }}
          />
          <button
            type="submit"
            className="py-2 px-4 rounded-lg text-sm font-medium border-0 cursor-pointer transition-opacity hover:opacity-80"
            style={{ background: 'var(--accent-500)', color: 'white' }}
          >
            {sent ? 'Opening mail client...' : 'Send Message'}
          </button>
        </form>

        {/* Social links */}
        <div>
          <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Connect</h3>
          <div className="flex flex-col gap-2">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-2.5 px-3 rounded-lg no-underline transition-all hover:translate-x-1"
                style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" style={{ fill: 'var(--accent-500)' }}>
                  <path d={s.icon} />
                </svg>
                <span className="text-sm">{s.name}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 ml-auto opacity-30">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>

          {/* Calendar link */}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 mt-4 py-2.5 px-3 rounded-lg no-underline text-sm font-medium border transition-colors hover:border-[var(--accent-400)]"
            style={{ borderColor: 'var(--border-light)', color: 'var(--accent-500)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <rect x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Schedule a meeting
          </a>
        </div>
      </div>
    </div>
  )
}

export default ContactApp
