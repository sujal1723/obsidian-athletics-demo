import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import cfg from '../../data/gymConfig'
export default function Nav() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false), { pathname } = useLocation()
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = '' } }, [open])
  return (
    <nav className={'nav ' + (solid || open ? 'solid' : '')}>
      <Link to="/" className="logo">{cfg.short}</Link>
      <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
      <div id="menu" className={'links ' + (open ? 'open' : '')}>
        {cfg.nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'on' : '')}>{label}</NavLink>)}
        <Link to="/schedule" className="btn">Book a session</Link>
      </div>
    </nav>
  )
}
