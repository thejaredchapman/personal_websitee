import { useState } from 'react'
import { workProjects, personalProjects, claudeBuilds, devProjects, mcpProjects } from '../../content/projects'

function ProjectsApp() {
  const [hoveredTitle, setHoveredTitle] = useState(null)

  return (
    <div className="p-6 max-[768px]:p-4">
      <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Projects</h2>
      <p className="text-sm mb-5" style={{ color: 'var(--text-tertiary)' }}>Things I've built and shipped</p>

      {/* Work Projects */}
      <p className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>Work Projects</p>
      <div className="flex flex-col gap-3 mb-7">
        {workProjects.map((p) => (
          <div
            key={p.name}
            className="rounded-xl p-4 border overflow-hidden relative"
            style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}
          >
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, var(--accent-500), var(--accent-300))' }} />
            <div className="flex items-start justify-between gap-2 mb-1 flex-wrap">
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{p.name}</h3>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[10px] py-0.5 px-2 rounded-full font-medium" style={{ background: 'var(--accent-100)', color: 'var(--accent-700)' }}>{p.status}</span>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-[10px] py-0.5 px-2 rounded-full font-medium no-underline transition-opacity hover:opacity-70" style={{ background: 'var(--bg-primary)', color: 'var(--text-tertiary)', border: '1px solid var(--border-light)' }}>
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
            <p className="text-[10px] font-medium mb-2" style={{ color: 'var(--accent-500)' }}>{p.company} · {p.period}</p>
            <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>{p.desc}</p>
            <div className="flex gap-1 flex-wrap">
              {p.tags.map((t) => (
                <span key={t} className="text-[10px] py-0.5 px-1.5 rounded font-mono" style={{ background: 'var(--bg-primary)', color: 'var(--text-tertiary)', border: '1px solid var(--border-light)' }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Claude Agents & Platform Builds */}
      <div className="pb-7 mb-7 border-b" style={{ borderColor: 'var(--border-light)' }}>
        <h3 className="text-base font-semibold mb-0.5" style={{ color: 'var(--text-primary)' }}>Claude Agents &amp; Platform Builds</h3>
        <p className="text-xs mb-4" style={{ color: 'var(--text-tertiary)' }}>Agents, skills, plugins, and guardrails built on the Claude API and Claude Code</p>
        <div className="grid grid-cols-2 gap-3 max-[768px]:grid-cols-1">
          {claudeBuilds.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl p-4 border no-underline transition-all duration-200 hover:border-[var(--accent-300)] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_var(--shadow-accent)]"
              style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)', color: 'inherit' }}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 shrink-0 opacity-30 group-hover:opacity-80 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--accent-500)' }}>
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-tertiary)' }}>{p.desc}</p>
              <div className="flex gap-1 flex-wrap">
                {p.tags.map((t) => (
                  <span key={t} className="text-[10px] py-0.5 px-2 rounded-full font-medium" style={{ background: 'var(--accent-100)', color: 'var(--accent-700)' }}>{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Personal Projects */}
      <p className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>Personal Projects</p>
      <div className="grid grid-cols-2 gap-3 mb-8 max-[768px]:grid-cols-1">
        {personalProjects.map((p) => (
          <a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-xl p-4 border no-underline transition-all duration-200 hover:border-[var(--accent-300)] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_var(--shadow-accent)]"
            style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)', color: 'inherit' }}
            onMouseEnter={() => setHoveredTitle(p.title)}
            onMouseLeave={() => setHoveredTitle(null)}
          >
            {hoveredTitle === p.title && (
              <div className="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-[320px] h-[200px] rounded-lg overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.3)] border pointer-events-none z-[100] animate-[previewFadeIn_0.2s_ease]" style={{ borderColor: 'var(--border-color, rgba(255,255,255,0.1))', background: 'var(--bg-secondary)' }}>
                <iframe
                  src={p.url}
                  title={`${p.title} preview`}
                  loading="lazy"
                  className="w-[960px] h-[600px] border-none scale-[0.333] origin-top-left pointer-events-none"
                />
              </div>
            )}
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 shrink-0 opacity-30 group-hover:opacity-80 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--accent-500)' }}>
                <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-tertiary)' }}>{p.desc}</p>
            <div className="flex gap-1 flex-wrap">
              {p.tags.map((t) => (
                <span key={t} className="text-[10px] py-0.5 px-2 rounded-full font-medium" style={{ background: 'var(--accent-100)', color: 'var(--accent-700)' }}>{t}</span>
              ))}
            </div>
          </a>
        ))}
      </div>

      {/* Developer Improvements */}
      <div className="pt-6 border-t" style={{ borderColor: 'var(--border-light)' }}>
        <h3 className="text-base font-semibold mb-0.5" style={{ color: 'var(--text-primary)' }}>Developer Improvements</h3>
        <p className="text-xs mb-4" style={{ color: 'var(--text-tertiary)' }}>Tools, guides, and resources for developer workflows</p>
        <div className="grid grid-cols-2 gap-3 max-[768px]:grid-cols-1">
          {devProjects.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl p-4 border no-underline transition-all duration-200 hover:border-[var(--accent-300)] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_var(--shadow-accent)]"
              style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)', color: 'inherit' }}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 shrink-0 opacity-30 group-hover:opacity-80 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--accent-500)' }}>
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-tertiary)' }}>{p.desc}</p>
              <div className="flex gap-1 flex-wrap">
                {p.tags.map((t) => (
                  <span key={t} className="text-[10px] py-0.5 px-2 rounded-full font-medium" style={{ background: 'var(--accent-100)', color: 'var(--accent-700)' }}>{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* MCP Servers */}
      <div className="pt-6 mt-6 border-t" style={{ borderColor: 'var(--border-light)' }}>
        <h3 className="text-base font-semibold mb-0.5" style={{ color: 'var(--text-primary)' }}>MCP Servers</h3>
        <p className="text-xs mb-4" style={{ color: 'var(--text-tertiary)' }}>MCP servers I've built to extend what AI agents can do</p>
        <div className="grid grid-cols-2 gap-3 max-[768px]:grid-cols-1">
          {mcpProjects.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl p-4 border no-underline transition-all duration-200 hover:border-[var(--accent-300)] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_var(--shadow-accent)]"
              style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)', color: 'inherit' }}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 shrink-0 opacity-30 group-hover:opacity-80 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--accent-500)' }}>
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-tertiary)' }}>{p.desc}</p>
              <div className="flex gap-1 flex-wrap">
                {p.tags.map((t) => (
                  <span key={t} className="text-[10px] py-0.5 px-2 rounded-full font-medium" style={{ background: 'var(--accent-100)', color: 'var(--accent-700)' }}>{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectsApp
