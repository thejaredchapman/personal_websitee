import OsThemePicker from '../OsThemePicker'

function SettingsApp() {
  return (
    <div className="p-6 max-[768px]:p-4">
      <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Settings</h2>
      <p className="text-sm mb-5" style={{ color: 'var(--text-tertiary)' }}>Customize your experience</p>

      <div className="p-4 border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)', borderRadius: 'var(--os-radius)' }}>
        <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Appearance</h3>
        <p className="text-xs mb-4" style={{ color: 'var(--text-tertiary)' }}>Pick an operating system, then light or dark</p>
        <OsThemePicker />
      </div>

      <div className="p-4 border mt-4" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-light)', borderRadius: 'var(--os-radius)' }}>
        <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Layout</h3>
        <p className="text-xs mb-3" style={{ color: 'var(--text-tertiary)' }}>See this site as a scrolling blueprint instead</p>
        <a href="/?view=blueprint" className="inline-block py-2 px-3 rounded-lg text-xs font-medium no-underline hover:opacity-80" style={{ background: 'var(--accent-500)', color: 'white' }}>
          Switch to Blueprint view
        </a>
      </div>
    </div>
  )
}

export default SettingsApp
