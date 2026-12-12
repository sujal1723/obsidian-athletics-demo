import { useEffect, useState } from 'react'
import cfg from '../data/gymConfig'
import Photo from '../components/ui/Photo'
import Reveal from '../components/ui/Reveal'
import { Section, PageHero } from '../components/ui/Section'
export default function Facilities() {
  const [open, setOpen] = useState(null)
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') setOpen(null); if (open !== null && e.key === 'ArrowRight') setOpen((open + 1) % cfg.zones.length); if (open !== null && e.key === 'ArrowLeft') setOpen((open + cfg.zones.length - 1) % cfg.zones.length) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [open])
  return (<>
    <PageHero light label="Facilities" title="Seven spaces." text="Select a space to open the gallery." />
    <Section light className="mosaic">{cfg.zones.map((z, i) => <Reveal key={z.name} className={'tile t' + (i % 4)}><button className="tilebtn" onClick={() => setOpen(i)}><Photo k={z.img} alt={z.name} /><span><b>{z.name}</b><br />{z.text}</span></button></Reveal>)}</Section>
    {open !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={cfg.zones[open].name} onClick={() => setOpen(null)}><div onClick={(e) => e.stopPropagation()}>
      <Photo k={cfg.zones[open].img} alt={cfg.zones[open].name} eager /><h3>{cfg.zones[open].name}</h3><p>{cfg.zones[open].text}</p>
      <button className="btn o" onClick={() => setOpen((open + cfg.zones.length - 1) % cfg.zones.length)}>Previous</button> <button className="btn o" onClick={() => setOpen((open + 1) % cfg.zones.length)}>Next</button> <button className="btn" autoFocus onClick={() => setOpen(null)}>Close</button></div></div>}
  </>)
}
