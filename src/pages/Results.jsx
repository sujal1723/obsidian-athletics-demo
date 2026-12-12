import cfg from '../data/gymConfig'
import Photo from '../components/ui/Photo'
import Reveal from '../components/ui/Reveal'
import { Section, PageHero, Note } from '../components/ui/Section'
export default function Results() {
  return (<>
    <PageHero label="Results" title="Member journeys." />
    <Section><Note>All content here is illustrative demonstration material. Stock photography does not depict real members.</Note>
      <div className="grid">{cfg.journeys.map((j) => <Reveal key={j.title} className="card"><div className="ba"><Photo k={j.img} alt={j.title + ' (before, demo)'} /><Photo k={j.img} alt={j.title + ' (after, demo)'} /></div><h3>{j.title}</h3><p>{j.text}</p></Reveal>)}</div></Section>
    <Section light><h2>Testimonials</h2>{cfg.testimonials.map((t) => <p key={t}>“{t}”</p>)}</Section>
  </>)
}
