import cfg from '../data/gymConfig'
import Photo from '../components/ui/Photo'
import Btn from '../components/ui/Btn'
import Reveal from '../components/ui/Reveal'
import { Section, PageHero } from '../components/ui/Section'
export default function Programs() {
  return (<>
    <PageHero label="Training" title="Eight programmes." />
    {cfg.programs.map((p, i) => <Section key={p.id} light={i % 2 === 0}><Reveal className={'split ' + (i % 2 ? 'flip' : '')}>
      <Photo k={p.id} alt={p.name} />
      <div><div className="lb">0{i + 1}</div><h2>{p.name}</h2><p>{p.intro}</p>
        <ul>{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul><p><b>Suitable for:</b> {p.audience}<br /><b>Intensity:</b> {p.intensity}</p>
        <Btn to={'/contact?programme=' + encodeURIComponent(p.name)}>Enquire</Btn></div></Reveal></Section>)}
  </>)
}
