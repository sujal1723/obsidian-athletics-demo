import cfg from '../data/gymConfig'
import Photo from '../components/ui/Photo'
import Btn from '../components/ui/Btn'
import Reveal from '../components/ui/Reveal'
import { Section, PageHero, Note } from '../components/ui/Section'
export default function Coaches() {
  return (<>
    <PageHero label="Coaches" title="The team." text="Fictional demonstration profiles." />
    {cfg.coaches.map((c, i) => <Section key={c.id} light={i % 2 === 0}><Reveal className={'split ' + (i % 2 ? 'flip' : '')}><Photo k={c.img} alt={c.name} />
      <div><div className="lb">{c.role}</div><h2>{c.name}</h2><p>Experience: {c.experience}</p><p>{c.bio}</p><p><i>{c.philosophy}</i></p><Btn to="/contact?programme=Personal%20Training">Enquire about personal training</Btn></div></Reveal></Section>)}
    <Section><Note>No real qualifications or achievements are implied by these demo profiles.</Note></Section>
  </>)
}
