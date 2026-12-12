import { useState } from 'react'
import { Link } from 'react-router-dom'
import cfg from '../../data/gymConfig'
export default function Footer() {
  const [done, setDone] = useState(false)
  return (
    <footer className="foot">
      <div><div className="logo">{cfg.short}</div><p>{cfg.tagline}</p></div>
      <div>{cfg.nav.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
      <div>{cfg.address}<br />{cfg.phone}<br />{cfg.email}{cfg.social.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>)}</div>
      <div>
        {done ? <p>Subscribed (demo only, nothing was sent).</p> : <form onSubmit={(e) => { e.preventDefault(); setDone(true) }}><label>Newsletter (demo)<input type="email" required placeholder="name@example.com" /></label><br /><button className="btn">Subscribe</button></form>}
        <p>© {new Date().getFullYear()} {cfg.name}. Demonstration website.</p>
      </div>
    </footer>
  )
}
