import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'
import Loader from './Loader'
import { useReducedMotion } from '../../hooks'
function BackToTop() {
  const [s, setS] = useState(false), reduced = useReducedMotion()
  useEffect(() => { const f = () => setS(scrollY > 700); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return s ? <button id="top" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}>↑</button> : null
}
export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { scrollTo(0, 0) }, [pathname])
  return (<>
    <Loader /><Nav />
    <main key={pathname} className="page"><Suspense fallback={<div className="pgload" />}><Outlet /></Suspense></main>
    <Footer /><BackToTop />
  </>)
}
