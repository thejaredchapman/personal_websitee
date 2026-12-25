import Interactive from './Interactive'
import useInView from './useInView'

// A card that fades in when scrolled to. It is a link only when it has a url.
export default function Card({ label, title, meta, desc, tags, url }) {
  const [ref, seen] = useInView()
  const link = url ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <Interactive as={url ? 'a' : 'div'} {...link} ref={ref} className={`bp-card ${seen ? 'is-in' : ''}`}>
      {label && <span className="bp-label">{label}</span>}
      <h4>{title}</h4>
      {meta && <p className="bp-label">{meta}</p>}
      <p>{desc}</p>
      {tags && <ul className="bp-tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>}
    </Interactive>
  )
}
