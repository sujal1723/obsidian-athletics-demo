import { lazy, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import cfg from './data/gymConfig'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Programs = lazy(() => import('./pages/Programs'))
const Facilities = lazy(() => import('./pages/Facilities'))
const Coaches = lazy(() => import('./pages/Coaches'))
const Membership = lazy(() => import('./pages/Membership'))
const Results = lazy(() => import('./pages/Results'))
const Schedule = lazy(() => import('./pages/Schedule'))
const Contact = lazy(() => import('./pages/Contact'))

export default function App() {
  useEffect(() => {
    const r = document.documentElement.style
    Object.entries(cfg.colors).forEach(([k, v]) => r.setProperty('--' + k, v))
    document.title = cfg.name
  }, [])
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/coaches" element={<Coaches />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/results" element={<Results />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
