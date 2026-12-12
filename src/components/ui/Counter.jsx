import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks'
export default function Counter({ to, label }) {
  const ref = useRef(null), [v, setV] = useState(0), reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) { setV(to); return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect(); const t0 = performance.now()
      const tick = (t) => { const p = Math.min(1, (t - t0) / 1400); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick) }
      requestAnimationFrame(tick)
    })
    io.observe(ref.current); return () => io.disconnect()
  }, [to, reduced])
  return <div ref={ref}><b>{v.toLocaleString('en-IN')}</b><span>{label}</span></div>
}
