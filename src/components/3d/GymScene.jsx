import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import cfg from '../../data/gymConfig'

const M = {
  stone: new THREE.MeshStandardMaterial({ color: 0x2a3445, roughness: 0.9 }),
  sand: new THREE.MeshStandardMaterial({ color: 0xd8c9b5, roughness: 0.8 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xc9a66b, metalness: 1, roughness: 0.3 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x8a94a3, metalness: 1, roughness: 0.35 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x10192a, roughness: 0.5, metalness: 0.4 }),
  glow: new THREE.MeshBasicMaterial({ color: 0xf2d9a8 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x9fb8d8, transparent: true, opacity: 0.25, metalness: 0.9, roughness: 0.1 }),
  turf: new THREE.MeshStandardMaterial({ color: 0x1d3a4a, roughness: 1 })
}
const B = ({ a, p, m, r }) => <mesh position={p} rotation={r} material={M[m]}><boxGeometry args={a} /></mesh>
const Y = ({ a, p, m, r }) => <mesh position={p} rotation={r} material={M[m]}><cylinderGeometry args={a} /></mesh>
const HZ = [0, 0, Math.PI / 2]
const WAY = [22, 6, -14, -34, -52] // camera z per stage

function Sign() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 128
    const x = c.getContext('2d'); x.fillStyle = cfg.colors.gold; x.font = '600 70px sans-serif'; x.textAlign = 'center'; x.fillText(cfg.short, 512, 85)
    return new THREE.CanvasTexture(c)
  }, [])
  return <mesh position={[0, 10.6, 11]}><planeGeometry args={[7, 0.9]} /><meshBasicMaterial map={tex} transparent /></mesh>
}
function Entrance() {
  return <group>
    <B a={[14, 12, 1.5]} p={[-11, 6, 10]} m="stone" /><B a={[14, 12, 1.5]} p={[11, 6, 10]} m="stone" />
    <B a={[8, 3, 1.5]} p={[0, 10.5, 10]} m="sand" /><B a={[8, 0.2, 0.3]} p={[0, 9, 10.9]} m="gold" />
    <B a={[3.8, 7, 0.1]} p={[-2, 3.5, 10]} m="glass" /><B a={[3.8, 7, 0.1]} p={[2, 3.5, 10]} m="glass" /><Sign />
  </group>
}
function Corridor() {
  const zs = []; for (let z = 6; z > -16; z -= 3) zs.push(z)
  return <group>
    {zs.map((z) => <group key={z}><B a={[0.6, 8, 0.6]} p={[-4, 4, z]} m="stone" /><B a={[0.6, 8, 0.6]} p={[4, 4, z]} m="stone" /><B a={[8.6, 0.4, 0.6]} p={[0, 8, z]} m="sand" /><B a={[7, 0.08, 0.12]} p={[0, 7.7, z - 1.5]} m="glow" /></group>)}
    <B a={[0.4, 8, 24]} p={[-4.4, 4, -5]} m="stone" /><B a={[0.4, 8, 24]} p={[4.4, 4, -5]} m="stone" />
  </group>
}
function Strength({ mobile }) {
  const n = mobile ? 3 : 5
  return <group>
    {Array.from({ length: n }, (_, i) => { const z = -22 - i * 5, x = i % 2 ? -6 : 6; return <group key={i}>
      <B a={[0.25, 5, 0.25]} p={[x - 1.2, 2.5, z]} m="steel" /><B a={[0.25, 5, 0.25]} p={[x + 1.2, 2.5, z]} m="steel" /><B a={[2.7, 0.2, 0.2]} p={[x, 3.4, z]} m="gold" />
      <Y a={[0.06, 0.06, 3.4, 8]} p={[x, 3.5, z + 0.4]} m="steel" r={HZ} /><Y a={[0.5, 0.5, 0.12, 24]} p={[x - 1.4, 3.5, z + 0.4]} m="dark" r={HZ} /><Y a={[0.5, 0.5, 0.12, 24]} p={[x + 1.4, 3.5, z + 0.4]} m="dark" r={HZ} />
    </group> })}
    {Array.from({ length: 8 }, (_, i) => <group key={i}><Y a={[0.35, 0.35, 0.8, 16]} p={[-9 + i * 0.9, 0.5, -26]} m="dark" r={HZ} /><Y a={[0.25, 0.25, 0.5, 12]} p={[-9 + i * 0.9, 1.6, -26]} m="steel" r={HZ} /></group>)}
    {Array.from({ length: 6 }, (_, i) => <Y key={i} a={[0.9, 0.9, 0.18, 32]} p={[10, 0.1 + i * 0.19, -36]} m="dark" />)}
  </group>
}
function Performance({ mobile }) {
  const n = mobile ? 2 : 4
  return <group>
    <B a={[8, 0.05, 24]} p={[0, 0.03, -52]} m="turf" />
    {Array.from({ length: n }, (_, i) => { const z = -44 - i * 6, x = i % 2 ? -6.5 : 6.5; return <group key={i}><B a={[0.5, 6, 0.5]} p={[x, 3, z]} m="steel" /><B a={[0.15, 4, 0.15]} p={[x + (x > 0 ? -0.6 : 0.6), 3, z]} m="gold" /><B a={[1.2, 0.3, 0.3]} p={[x, 1, z]} m="dark" /></group> })}
    {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[-2 + i, 5.5, -50]} material={M.gold}><torusGeometry args={[0.4, 0.05, 8, 24]} /></mesh>)}
    <B a={[2.5, 0.5, 1]} p={[0, 0.3, -56]} m="dark" />
  </group>
}
function Particles({ mobile }) {
  const arr = useMemo(() => { const n = mobile ? 80 : 260, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = (Math.random() - 0.5) * 20; a[i * 3 + 1] = Math.random() * 8; a[i * 3 + 2] = 14 - Math.random() * 80 } return a }, [mobile])
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[arr, 3]} /></bufferGeometry><pointsMaterial size={0.06} color="#D8C9B5" transparent opacity={0.6} /></points>
}
// Camera rig: rig.t (0..1) is driven by GSAP ScrollTrigger in Home.jsx.
function Rig({ rig, mobile, reduced }) {
  const cur = useRef(0), light = useRef()
  useFrame(({ camera, pointer }) => {
    cur.current += (rig.t - cur.current) * (reduced ? 1 : 0.07)
    const f = cur.current * (WAY.length - 1), i = Math.min(WAY.length - 2, Math.floor(f)), e = f - i, k = e * e * (3 - 2 * e)
    const z = WAY[i] + (WAY[i + 1] - WAY[i]) * k, mx = reduced ? 0 : pointer.x
    camera.position.set(mx * 0.8, (mobile ? 2.2 : 1.8) + (reduced ? 0 : Math.sin(cur.current * 30) * 0.03), z)
    camera.lookAt(mx * 2, 2.2, z - 12)
    if (light.current) light.current.position.set(0, 5, z - 4)
  })
  return <pointLight ref={light} color="#ffd9a0" intensity={30} distance={28} decay={1.2} />
}
export default function GymScene({ rig, mobile, reduced }) {
  return (
    <Canvas dpr={mobile ? 1 : [1, 2]} camera={{ fov: mobile ? 72 : 60, near: 0.1, far: 80 }} gl={{ antialias: !mobile, powerPreference: 'high-performance' }}>
      <color attach="background" args={['#0A1424']} />
      <fog attach="fog" args={['#0A1424', 8, mobile ? 34 : 48]} />
      <ambientLight intensity={1.1} color="#8fa4c8" />
      <pointLight position={[0, 7, -30]} color="#C9A66B" intensity={25} distance={30} decay={1.2} />
      <B a={[60, 0.2, 150]} p={[0, 0, -50]} m="dark" />
      <Entrance /><Corridor /><Strength mobile={mobile} /><Performance mobile={mobile} /><Particles mobile={mobile} />
      <Rig rig={rig} mobile={mobile} reduced={reduced} />
    </Canvas>
  )
}
