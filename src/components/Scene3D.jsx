import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ── Starfield using raw three.js primitives ── */
function Stars({ count = 700 }) {
  const ref = useRef()

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 50
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return geo
  }, [count])

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.008
    ref.current.rotation.x += delta * 0.003
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#ffffff"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  )
}

/* ── Torus knot — wireframe + glow shell ── */
function TorusKnot({ mouseRef }) {
  const group  = useRef()
  const autoRY = useRef(0)

  useFrame((_, delta) => {
    autoRY.current += delta * 0.18
    const tx = mouseRef.current.y * 0.55
    const ty = mouseRef.current.x * 0.55 + autoRY.current
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.042
    group.current.rotation.y += (ty - group.current.rotation.y) * 0.042
  })

  const knotArgs = [1.15, 0.36, 300, 32]

  return (
    <group ref={group}>
      {/* Dark solid inner */}
      <mesh>
        <torusKnotGeometry args={knotArgs} />
        <meshStandardMaterial color="#080808" roughness={0.05} metalness={0.95} />
      </mesh>

      {/* Lime wireframe */}
      <mesh>
        <torusKnotGeometry args={knotArgs} />
        <meshBasicMaterial color="#b8ff00" wireframe transparent opacity={0.9} />
      </mesh>

      {/* Outer glow shell (back-face, large, very faint) */}
      <mesh scale={[1.07, 1.07, 1.07]}>
        <torusKnotGeometry args={[1.15, 0.36, 80, 12]} />
        <meshBasicMaterial
          color="#b8ff00"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  )
}

/* ── Scene contents ── */
function SceneContents({ mouseRef }) {
  return (
    <>
      <ambientLight intensity={0.06} />
      <pointLight position={[8, 8, 8]}    intensity={2}   color="#b8ff00" />
      <pointLight position={[-8, -6, -8]} intensity={0.8} color="#003cff" />
      <Stars />
      <TorusKnot mouseRef={mouseRef} />
    </>
  )
}

/* ── Exported canvas wrapper ── */
export default function Scene3D({ mouseRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.8], fov: 46, near: 0.1, far: 200 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ background: 'transparent', width: '100%', height: '100%' }}
    >
      <SceneContents mouseRef={mouseRef} />
    </Canvas>
  )
}
