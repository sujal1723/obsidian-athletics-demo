import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import cfg from '../data/gymConfig'
import Photo from '../components/ui/Photo'
import Btn from '../components/ui/Btn'
import Reveal from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { hasWebGL, useIsMobile, useReducedMotion } from '../hooks'
gsap.registerPlugin(ScrollTrigger)
const GymScene = lazy(() => import('../components/3d/GymScene'))

function Testimonials() {
  const [i, setI] = useState(0), n = cfg.testimonials.length
  return <div><h2>“{cfg.testimonials[i]}”</h2>
    <Btn outline aria-label="Previous testimonial" onClick={() => setI((i + n - 1) % n)}>←</Btn> <Btn outline aria-label="Next testimonial" onClick={() => setI((i + 1) % n)}>→</Btn>
    <p className="note">Demo testimonials, not real members.</p></div>
}

export default function Home() {
  const fly = useRef(null), bar = useRef(null), rig = useRef({ t: 0 }).current
  const [stage, setStage] = useState(0)
  const reduced = useReducedMotion(), mobile = useIsMobile(), gl = useMemo(hasWebGL, [])
  useEffect(() => {
    // GSAP ScrollTrigger drives rig.t (0..1); the R3F camera rig reads it each frame.
    const ctx = gsap.context(() => {
      gsap.to(rig, { t: 1, ease: 'none', scrollTrigger: { trigger: fly.current, start: 'top top', end: 'bottom bottom', scrub: reduced ? true : 1,
        onUpdate: (s) => { setStage(Math.min(4, Math.floor(s.progress * 5))); if (bar.current) bar.current.style.width = s.progress * 100 + '%' } } })
    }, fly)
    return () => ctx.revert()
  }, [reduced, rig])
  const skip = () => scrollTo({ top: fly.current.offsetTop + fly.current.offsetHeight, behavior: reduced ? 'auto' : 'smooth' })
  return (<>
    <div className="fly" ref={fly}><div className="stick">
      {gl ? <Suspense fallback={<Photo k="hero" alt="Gym interior" className="fill" eager />}><GymScene rig={rig} mobile={mobile} reduced={reduced} /></Suspense> : <Photo k="hero" alt="Gym interior" className="fill" eager />}
      <div className="big" aria-hidden="true">0{stage + 1}</div>
      {cfg.stages.map((s, i) => <div key={i} className={'stage ' + (stage === i ? 'on' : '')}><div className="lb">{s[0]}</div>{i === 4 ? <h1>{s[1]}</h1> : <h2>{s[1]}</h2>}<p>{s[2]}</p>
        {i === 4 && <div className="row2"><Btn to="/facilities">Explore the club</Btn> <Btn to="/contact" outline>Book a free session</Btn></div>}</div>)}
      <button id="skip" onClick={skip}>Skip intro</button><div className="bar" ref={bar} />
    </div></div>
    <Section light><Reveal><div className="lb">Brand statement</div><h2>Training is architecture.</h2><p>{cfg.name} is a demonstration brand: coached, precise and quiet strength, conditioning and recovery.</p></Reveal></Section>
    <Section><Reveal><div className="lb">Philosophy</div><h2>Built on three ideas.</h2></Reveal><div className="asym"><Photo k="story" alt="Club architecture" /><Photo k="equipment" alt="Equipment detail" /></div></Section>
    <Section light><Reveal><div className="lb">Training</div><h2>Eight programmes.</h2></Reveal><div className="grid">{cfg.programs.slice(0, 4).map((p) => <Btn key={p.id} to="/programs" className="card"><h3>{p.name}</h3><p>{p.intro}</p></Btn>)}</div></Section>
    <Section><Reveal><div className="lb">Coaching</div><h2>Meet the coaches.</h2><p>Demo profiles. Replace in gymConfig.js.</p><Btn to="/coaches" outline>Our coaches</Btn></Reveal></Section>
    <Section light><Reveal><div className="lb">Membership</div><h2>From ₹{cfg.plans[0].monthly.toLocaleString('en-IN')}/month</h2><p>Demonstration prices.</p><Btn to="/membership">View plans</Btn></Reveal></Section>
    <Section><Testimonials /></Section>
    <Section light><Reveal><h2>Try a session on us.</h2><Btn to="/contact">Book a free session</Btn></Reveal></Section>
  </>)
}
