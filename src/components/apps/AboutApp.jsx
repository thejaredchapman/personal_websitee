function AboutApp() {
  return (
    <div className="p-6 max-[768px]:p-4">
      {/* Hero card */}
      <div className="rounded-2xl p-6 border relative overflow-hidden" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}>
        {/* Accent gradient strip */}
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, var(--accent-500), var(--accent-300))' }} />

        <div className="flex gap-6 items-center max-[768px]:flex-col max-[768px]:text-center">
          {/* Photo */}
          <div className="relative shrink-0">
            <div className="w-28 h-28 rounded-full overflow-hidden ring-2 ring-offset-2" style={{ '--tw-ring-color': 'var(--accent-400)', '--tw-ring-offset-color': 'var(--bg-secondary)' }}>
              <img src="/selfie.jpg" alt="Jared Chapman" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] border-2" style={{ background: 'var(--accent-500)', borderColor: 'var(--bg-secondary)', color: 'white' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3 h-3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 max-[768px]:justify-center">
              <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Jared Chapman</h1>
            </div>
            <p className="text-sm font-medium mb-2" style={{ color: 'var(--accent-500)' }}>Developer Support &amp; Solutions Engineer</p>
            <p className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Engineer who teaches. I help people build with AI, safely and confidently.</p>
            <div className="flex items-center gap-3 text-xs flex-wrap max-[768px]:justify-center" style={{ color: 'var(--text-tertiary)' }}>
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Los Angeles, CA · will relocate (SF, NYC, Seattle)
              </span>
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                Atlanta native
              </span>
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Former Google
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="mt-5 grid grid-cols-2 gap-3 max-[768px]:grid-cols-1">
        <div className="rounded-xl p-4 border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-100)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5" style={{ color: 'var(--accent-600)' }}><path d="M12 19V5M5 12l7-7 7 7"/></svg>
            </span>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>What I Do</h3>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            I fix developers' integration problems, then make sure the next person doesn't hit them. AbbVie hired me to resolve developers' REST API errors; when Claude Code arrived without official support, I became the person teams came to for it. I trace issues end to end, file product tickets for the friction I find, and turn fixes into integration guides, troubleshooting playbooks, demos, and office hours so people can unblock themselves without me in the room. Whether it's a first prompt or a production rollout, I bridge what the tools can technically do and what actually works for the people using them, in any environment, regulated or not. My approach is each one, teach one. I start by asking, “What specifically do you need help with?” Then we work on it together.
          </p>
        </div>

        <div className="rounded-xl p-4 border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-100)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5" style={{ color: 'var(--accent-600)' }}><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.5 3 6 3s6-1.5 6-3v-5"/></svg>
            </span>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>The Journey</h3>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            I'm a self-taught software engineer. I started during the pandemic, after more than ten years of helping customers solve problems, taught myself
            Python, and landed a spot in Google's software engineering apprenticeship program:
            a non-traditional path from mortgage-industry admin work to building latency and
            reliability tooling for Google Search and BigQuery.
          </p>
        </div>

        <div className="rounded-xl p-4 border col-span-2 max-[768px]:col-span-1" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-100)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5" style={{ color: 'var(--accent-600)' }}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
            </span>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>The Vibe</h3>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            A decade of improv in Chicago at Second City, iO, and The Annoyance, and classes now at The Groundlings, shape how I explain technical ideas to business and technical audiences, and how I coach other people to demo. I have a B.S. in Communication and Media Studies from Georgia State and 15 Claude Academy courses, and I'm an extreme extrovert who goes deep on everything that catches
            my curiosity. I'm from Atlanta, Chicago holds my heart, and I'm now soaking up
            everything California has to offer with my fianc&eacute;e Avery Wine and our son,
            Dr. Pugsley Bikini. If you're even slightly interested in talking, reach out. It's
            genuinely my favorite thing to do.
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-xl p-4 border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}>
        <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Writing &amp; Community</h3>
        <ul className="text-xs leading-relaxed list-disc pl-4" style={{ color: 'var(--text-secondary)' }}>
          <li><strong>Claude Community Los Angeles:</strong> Presented a team demo that placed third at the first event (August 2026).</li>
          <li><strong>Claude Community x Tavily Build Day:</strong> Mentored four teams, about 20 people (December 2026).</li>
          <li><strong>Writing:</strong> “Nobody Remembers Your Yearly Compliance Deck” on Medium, and friendly, plain-language LinkedIn posts about AI safety.</li>
        </ul>
      </div>

      {/* Quick stats row */}
      <div className="mt-4 flex gap-2 max-[768px]:flex-wrap">
        {[
          { emoji: '🍑', label: 'From', value: 'Atlanta' },
          { emoji: '🌴', label: 'Based In', value: 'Los Angeles' },
          { emoji: '🤖', label: 'Focus', value: 'Generative AI' },
          { emoji: '🐶', label: 'Son', value: 'Dr. Pugsley Bikini', href: 'https://www.instagram.com/drpugsleybikini' },
        ].map((stat) => (
          <div key={stat.label} className="flex-1 min-w-0 rounded-lg py-2.5 px-3 border text-center" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}>
            <div className="text-base mb-0.5">{stat.emoji}</div>
            <div className="text-[11px] font-bold truncate" style={{ color: 'var(--text-primary)' }}>
              {stat.href ? <a href={stat.href} target="_blank" rel="noreferrer" className="underline hover:opacity-80">{stat.value}</a> : stat.value}
            </div>
            <div className="text-[9px] uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* AI & ML Work */}
      <div className="mt-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 rounded-full" style={{ background: 'var(--accent-500)' }} />
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>What I Build</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 max-[768px]:grid-cols-1">
          {[
            { title: 'AI Platform Field Guide', desc: 'Sourced, interactive guide to Claude, ChatGPT, Gemini, and Copilot: plans, API pricing, privacy, and 200 use cases. A weekly Claude Haiku routine flags platform changes so the content stays current', tags: ['Enablement', 'Content Freshness'], icon: '🧭' },
            { title: 'Claude Agent Demos', desc: 'Three Claude agents (expense checker, research analyst, scheduler) built on tool use, with human approval, citation checks, prompt-injection tests, and evals', tags: ['Claude API', 'Tool Use', 'Evals'], icon: '🤖' },
            { title: 'EvalForge Lite', desc: "Open-source tool for picking an AI model with evidence, not guesswork. Compare up to 4 models side by side across OpenRouter, Bedrock, Vertex AI, and Foundry, with an MCP server and Claude Code plugin for agents", tags: ['Python', 'MCP', 'Multi-cloud'], icon: '⚖️' },
            { title: 'LLM Developer Support', desc: 'Supporting developers on LLM integration, A/B testing models', tags: ['LLMs', 'Vertex AI'], icon: '🧠' },
            { title: 'BigQuery DataFrames', desc: 'Python and DataFrames APIs using Pandas, Ibis, PyArrow', tags: ['Python', 'Pandas'], icon: '📊' },
            { title: 'Ibis Open Source', desc: 'Added microsecond precision method to the Ibis library', tags: ['Open Source', 'SQL'], icon: '🔓' },
            { title: 'Searchmark Tools', desc: 'OOP architecture in Java for Google Search performance tools', tags: ['Java', 'gRPC'], icon: '🔍' },
          ].map((item) => (
            <div key={item.title} className="group rounded-xl p-4 border transition-all duration-200 hover:border-[var(--accent-300)] hover:-translate-y-0.5" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}>
              <div className="flex items-start gap-3">
                <span className="text-lg mt-0.5">{item.icon}</span>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
                  <p className="text-xs mb-2 leading-relaxed" style={{ color: 'var(--text-tertiary)' }}>{item.desc}</p>
                  <div className="flex gap-1 flex-wrap">
                    {item.tags.map((t) => (
                      <span key={t} className="text-[10px] py-0.5 px-2 rounded-full font-medium" style={{ background: 'var(--accent-100)', color: 'var(--accent-700)' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AboutApp
