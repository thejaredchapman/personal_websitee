import Scene from '../Scene'
import Card from '../Card'
import Interactive from '../Interactive'
import { experience, projects, devImprovements, education, certifications, skills } from '../../content/resume'

const rows = (items, title, sub, year) => (
  <ul className="bp-rows">
    {items.map((x) => <li key={x[title]}><span>{x.url ? <a href={x.url} target="_blank" rel="noopener noreferrer">{x[title]}</a> : x[title]} <em>{x[sub]}</em></span><span className="bp-label">{x[year]}</span></li>)}
  </ul>
)

export default function Appendix() {
  return (
    <Scene id="appendix" label="Appendix" pin={false}>
      {() => (
        <div className="bp-wide">
          <h2 className="bp-h2"><em>Appendix A.</em> <span className="bp-label">résumé</span></h2>
          <div className="bp-actions">
            <Interactive as="a" href="/jared_chapman_resume.html" target="_blank" rel="noopener noreferrer" className="bp-btn">View Full Resume</Interactive>
            <Interactive as="a" href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="bp-btn">Download PDF</Interactive>
          </div>

          <h3 className="bp-group">Experience</h3>
          {experience.map((job) => (
            <article key={job.role} className="bp-job">
              <h4>{job.role} <span className="bp-label">{job.period}</span></h4>
              <p className="bp-company">{job.company}</p>
              {job.team && <p className="bp-label">{job.team}</p>}
              <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          ))}

          <h3 className="bp-group">Projects</h3>
          <div className="bp-cards">
            {[...projects, ...devImprovements].map((x) => <Card key={x.name} label={x.status} title={x.name} desc={x.description} tags={x.tags} url={x.url} />)}
          </div>

          <h3 className="bp-group">Education</h3>
          {rows(education, 'school', 'degree', 'year')}
          <h3 className="bp-group">Certifications</h3>
          {rows(certifications, 'name', 'org', 'year')}
          <h3 className="bp-group">Skills</h3>
          <ul className="bp-tags">{skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      )}
    </Scene>
  )
}
