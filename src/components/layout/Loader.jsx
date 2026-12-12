import { useEffect, useState } from 'react'
import cfg from '../../data/gymConfig'
import { useReducedMotion } from '../../hooks'
export default function Loader() {
  const [state, setState] = useState('show'), reduced = useReducedMotion()
  useEffect(() => { const a = setTimeout(() => setState('fade'), reduced ? 0 : 900), b = setTimeout(() => setState('gone'), reduced ? 50 : 1600); return () => { clearTimeout(a); clearTimeout(b) } }, [reduced])
  if (state === 'gone') return null
  return <div className={'loader ' + (state === 'fade' ? 'fade' : '')} aria-hidden="true"><span>{cfg.short}</span></div>
}
