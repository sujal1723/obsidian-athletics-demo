import cfg from '../data/gymConfig'
import Photo from '../components/ui/Photo'
import Btn from '../components/ui/Btn'
import Counter from '../components/ui/Counter'
import Reveal from '../components/ui/Reveal'
import { Section, PageHero, Note } from '../components/ui/Section'
export default function About() {
  return (<>
    <PageHero label="Our story" title="Why the club exists." text="Demo manifesto. Replace with the client's own story and mission." />
    <Section><div className="asym"><Photo k="story" alt="Club architecture" /><Photo k="equipment" alt="Equipment detail" /></div></Section>
    <Section light><Reveal><div className="lb">Values</div><h2>How we train.</h2></Reveal><div className="grid">{cfg.values.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></Section>
    <Section><div className="stats">{cfg.stats.map(([n, l]) => <Counter key={l} to={n} label={l} />)}</div><Note>Statistics are illustrative placeholders, not verified figures.</Note><Btn to="/coaches" outline>Meet the team</Btn> <Btn to="/membership">Join the club</Btn></Section>
  </>)
}
