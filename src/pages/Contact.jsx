import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import cfg from '../data/gymConfig'
import Btn from '../components/ui/Btn'
import { Section, PageHero } from '../components/ui/Section'
const F = ({ n, label, err, children }) => <><label htmlFor={n}>{label}</label>{children}<div className="err" role="alert">{err[n]}</div></>
export default function Contact() {
  const [sp] = useSearchParams(), [err, setErr] = useState({}), [done, setDone] = useState(null)
  const submit = (e) => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)), E = {}
    if (!d.name.trim()) E.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(d.email)) E.email = 'Enter a valid email, like name@example.com.'
    if (!/^[+\d][\d\s-]{7,}$/.test(d.phone)) E.phone = 'Enter a phone number with at least 8 digits.'
    setErr(E); if (!Object.keys(E).length) setDone(d.name)
  }
  return (<>
    <PageHero label="Contact" title="Book a free session." />
    <Section><div className="grid">
      <div><p>{cfg.address}<br />{cfg.phone}<br />{cfg.email}</p>{cfg.hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}<p>{cfg.social.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n} </a>)}</p>
        <div className="ph map"><small>Map placeholder: replace with an embed in Contact.jsx</small></div></div>
      {done ? <div className="ok"><h3>Enquiry received (demo)</h3><p>Thanks, {done}. This is a demonstration form: nothing was sent and no one will contact you.</p><Btn outline onClick={() => setDone(null)}>Send another</Btn></div> :
      <form onSubmit={submit} noValidate>
        <F err={err} n="name" label="Name"><input id="name" name="name" autoComplete="name" /></F>
        <F err={err} n="email" label="Email"><input id="email" name="email" autoComplete="email" /></F>
        <F err={err} n="phone" label="Phone"><input id="phone" name="phone" autoComplete="tel" /></F>
        <label htmlFor="programme">Interested programme</label><select id="programme" name="programme" defaultValue={sp.get('programme') || cfg.programs[0].name}>{cfg.programs.map((p) => <option key={p.id}>{p.name}</option>)}</select>
        <label htmlFor="time">Preferred time</label><select id="time" name="time"><option>Morning</option><option>Afternoon</option><option>Evening</option></select>
        <label htmlFor="message">Message</label><textarea id="message" name="message" rows="3" /><br /><Btn type="submit">Send enquiry</Btn>
      </form>}
    </div></Section>
  </>)
}
