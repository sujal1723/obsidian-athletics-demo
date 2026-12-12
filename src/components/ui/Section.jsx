import Reveal from './Reveal'
export const Section = ({ light, className = '', children, ...p }) => <section className={'sec ' + (light ? 'light ' : '') + className} {...p}>{children}</section>
export const PageHero = ({ label, title, text, light }) => (
  <Section light={light} className="pagehero"><Reveal><div className="lb">{label}</div><h1>{title}</h1>{text && <p>{text}</p>}</Reveal></Section>
)
export const Note = ({ children }) => <div className="note">{children}</div>
