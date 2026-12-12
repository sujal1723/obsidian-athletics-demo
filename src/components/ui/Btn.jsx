import { Link } from 'react-router-dom'
import { useReducedMotion, useMedia } from '../../hooks'
// Button/link with a subtle magnetic pull on desktop pointers.
export default function Btn({ to, outline, children, className = '', ...p }) {
  const reduced = useReducedMotion(), fine = useMedia('(pointer: fine)')
  const move = (e) => { if (reduced || !fine) return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px,${(e.clientY - r.top - r.height / 2) * 0.25}px)` }
  const reset = (e) => { e.currentTarget.style.transform = '' }
  const cls = 'btn ' + (outline ? 'o ' : '') + className
  return to ? <Link to={to} className={cls} onMouseMove={move} onMouseLeave={reset} {...p}>{children}</Link>
    : <button className={cls} onMouseMove={move} onMouseLeave={reset} {...p}>{children}</button>
}
