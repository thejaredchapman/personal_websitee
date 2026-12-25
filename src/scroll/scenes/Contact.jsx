import Scene from '../Scene'
import Interactive from '../Interactive'
import { socials, BOOKING_URL } from '../../content/contact'

export default function Contact() {
  return (
    <Scene id="contact" label="Contact" pin={false}>
      {() => (
        <div className="bp-wide">
          <h2 className="bp-h2"><em>Contact.</em></h2>
          <div className="bp-actions">
            {[...socials, { name: 'Schedule a meeting', url: BOOKING_URL }].map((s) => (
              <Interactive key={s.name} as="a" href={s.url} target="_blank" rel="noopener noreferrer" className="bp-btn">{s.name}</Interactive>
            ))}
          </div>
          <p className="bp-label">\end&#123;document&#125;</p>
        </div>
      )}
    </Scene>
  )
}
