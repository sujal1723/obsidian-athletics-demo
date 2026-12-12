import { useState } from 'react'
import cfg from '../../data/gymConfig'
// Shows a real image from /public/assets. If the file is missing, a labelled placeholder is shown (never an empty box).
export default function Photo({ k, alt, className = '', eager = false }) {
  const [failed, setFailed] = useState(false)
  const src = cfg.images[k]
  if (!src || failed) return <div className={'ph ' + className} role="img" aria-label={alt}><small>Photo slot: {alt}</small></div>
  return <img className={'photo ' + className} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}
