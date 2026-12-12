import { useEffect, useRef } from 'react'
export default function Reveal({ as: T = 'div', className = '', delay = 0, children, ...p }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el); return () => io.disconnect()
  }, [])
  return <T ref={ref} className={'rv ' + className} style={{ transitionDelay: delay + 'ms' }} {...p}>{children}</T>
}
