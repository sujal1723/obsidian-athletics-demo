import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
function Plate({ reduced }) {
  const g = useRef()
  useFrame((_, d) => { if (g.current && !reduced) { g.current.rotation.z += d * 0.4; g.current.rotation.y = Math.sin(performance.now() / 2000) * 0.3 } })
  return <group ref={g} rotation={[1.1, 0, 0]}>
    <mesh><cylinderGeometry args={[2, 2, 0.35, 64]} /><meshStandardMaterial color="#C6CBD0" metalness={1} roughness={0.22} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2, 0.12, 24, 64]} /><meshStandardMaterial color="#C9A66B" metalness={1} roughness={0.3} /></mesh>
    <mesh><cylinderGeometry args={[0.35, 0.35, 0.45, 32]} /><meshStandardMaterial color="#C9A66B" metalness={1} roughness={0.3} /></mesh>
  </group>
}
// Small lazy-loaded 3D object used on the membership page.
export default function PlateSculpture({ reduced }) {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.5], fov: 40 }}>
    <ambientLight intensity={0.8} /><pointLight position={[5, 5, 6]} intensity={80} /><pointLight position={[-6, -2, 3]} intensity={40} color="#C9A66B" /><Plate reduced={reduced} />
  </Canvas>
}
