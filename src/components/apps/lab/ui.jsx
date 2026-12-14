export function Button({ children, active, variant, state, ...props }) {
  return (
    <button type="button" className="fdf-btn" data-variant={variant} data-active={active || undefined} data-state={state} {...props}>
      {children}
    </button>
  )
}

export const Card = ({ children, tone }) => <div className="fdf-card" data-tone={tone}>{children}</div>
export const Text = ({ children }) => <p>{children}</p>

export const Message = ({ who, color, children }) => (
  <div className="fdf-msg" style={color && { '--tab': color }}>
    <span className="fdf-face" aria-hidden="true">{who.replace(/^Dr\.\s*/, '')[0]}</span>
    <div><strong>{who}</strong>{children}</div>
  </div>
)
