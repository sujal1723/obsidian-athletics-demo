import { useState } from 'react'
import cfg from '../data/gymConfig'
import { Section, PageHero, Note } from '../components/ui/Section'
export default function Schedule() {
  const days = Object.keys(cfg.schedule), [day, setDay] = useState(days[0]), [booked, setBooked] = useState({})
  return (<>
    <PageHero light label="Schedule" title="This week." />
    <Section light><div className="tabs" role="tablist">{days.map((d) => <button key={d} role="tab" aria-selected={day === d} className={day === d ? 'on' : ''} onClick={() => setDay(d)}>{d}</button>)}</div>
      {cfg.schedule[day].map((c, i) => { const key = day + i; return <div className="row" key={key}><div><b>{c[0]}</b> · {c[1]}<br /><small>{c[2]} · {c[3]} · {c[4]}</small></div>
        <button className={'btn ' + (booked[key] ? 'o' : '')} onClick={() => setBooked({ ...booked, [key]: !booked[key] })}>{booked[key] ? 'Requested (demo). Tap to undo' : 'Book session'}</button></div> })}
      <Note>Demo only. No booking is made and nothing is sent.</Note></Section>
  </>)
}
