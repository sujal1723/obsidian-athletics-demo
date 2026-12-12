import { lazy, Suspense, useMemo, useState } from 'react'
import cfg from '../data/gymConfig'
import Btn from '../components/ui/Btn'
import { Section, PageHero, Note } from '../components/ui/Section'
import { hasWebGL, useReducedMotion } from '../hooks'
const Plate = lazy(() => import('../components/3d/PlateSculpture'))
export default function Membership() {
  const [per, setPer] = useState('m'), gl = useMemo(hasWebGL, []), reduced = useReducedMotion()
  const price = (m) => (per === 'm' ? m : Math.round(m * cfg.quarterlyFactor)).toLocaleString('en-IN')
  return (<>
    <PageHero label="Membership" title="Choose your level." />
    <Section className="plate3d">{gl && <div className="plate"><Suspense fallback={null}><Plate reduced={reduced} /></Suspense></div>}
      <div className="tabs" role="tablist">{[['m', 'Monthly'], ['q', 'Quarterly']].map(([k, l]) => <button key={k} role="tab" aria-selected={per === k} className={per === k ? 'on' : ''} onClick={() => setPer(k)}>{l}</button>)}</div>
      <div className="grid">{cfg.plans.map((p) => <div className="card" key={p.name}><h3>{p.name}</h3><div className="price" key={per + p.name}>₹{price(p.monthly)}</div><span>per {per === 'm' ? 'month' : 'quarter'}</span><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul><Btn to="/contact">Join now</Btn></div>)}</div>
      <Note>Demonstration prices only. No payment is taken on this site.</Note></Section>
    <Section light><h2>Compare</h2><div className="scroll"><table><thead><tr><th></th>{cfg.plans.map((p) => <th key={p.name}>{p.name}</th>)}</tr></thead><tbody>
      {[['Gym access', () => true], ['Group training', (p) => p.group], ['Personal training', (p) => p.pt]].map(([l, f]) => <tr key={l}><td>{l}</td>{cfg.plans.map((p) => <td key={p.name}>{f(p) ? 'Included' : '—'}</td>)}</tr>)}</tbody></table></div></Section>
    <Section><h2>FAQ</h2>{cfg.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</Section>
  </>)
}
