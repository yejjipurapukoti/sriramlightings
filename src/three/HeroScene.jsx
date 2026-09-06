import { useRef, Suspense, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useIsMobile } from '../hooks/useMediaQuery'

// ── Camera smooth parallax ──────────────────────────────────────────────────
function CameraRig({ mx, my }) {
  const { camera } = useThree()
  useFrame(() => {
    camera.position.x += (mx.current * 1.2 - camera.position.x) * 0.035
    camera.position.y += (my.current * 0.7 - camera.position.y) * 0.035
    camera.lookAt(0, 0, 0)
  })
  return null
}

// ── Floating petal ───────────────────────────────────────────────────────────
function Petal({ pos, rot, spd, phase }) {
  const m = useRef()
  useFrame(({ clock }) => {
    if (!m.current) return
    const t = clock.getElapsedTime()
    m.current.position.y = pos[1] + Math.sin(t * spd + phase) * 0.7
    m.current.position.x = pos[0] + Math.cos(t * spd * 0.6 + phase) * 0.3
    m.current.rotation.z = rot[2] + Math.sin(t * spd * 0.4 + phase) * 0.25
    m.current.rotation.y = t * spd * 0.3
  })
  return (
    <mesh ref={m} position={pos} rotation={rot} scale={[0.12, 0.28, 0.04]}>
      <sphereGeometry args={[1, 6, 4]} />
      <meshStandardMaterial color="#E8CFC8" transparent opacity={0.35}
        roughness={0.9} side={THREE.DoubleSide} />
    </mesh>
  )
}

function FloatingPetals({ count = 16 }) {
  const petals = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    pos:  [(Math.random() - 0.5) * 14, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 4 - 2],
    rot:  [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    spd:  0.12 + Math.random() * 0.22,
    phase: Math.random() * Math.PI * 2,
  })), [count])
  return <group>{petals.map(p => <Petal key={p.id} {...p} />)}</group>
}

// ── Glow spheres ─────────────────────────────────────────────────────────────
function GlowSphere({ pos, color, r, spd, phase }) {
  const m = useRef()
  useFrame(({ clock }) => {
    if (!m.current) return
    const t = clock.getElapsedTime()
    m.current.position.y = pos[1] + Math.sin(t * spd + phase) * 0.5
    m.current.position.x = pos[0] + Math.cos(t * spd * 0.7 + phase) * 0.25
    const s = 1 + Math.sin(t * spd * 1.5 + phase) * 0.07
    m.current.scale.setScalar(s)
  })
  return (
    <mesh ref={m} position={pos}>
      <sphereGeometry args={[r, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5}
        transparent opacity={0.15} roughness={0} />
    </mesh>
  )
}

// ── Elegant ring ─────────────────────────────────────────────────────────────
function Ring({ pos, rot, spd, phase }) {
  const m = useRef()
  useFrame(({ clock }) => {
    if (!m.current) return
    const t = clock.getElapsedTime()
    m.current.rotation.x = rot[0] + t * spd * 0.25
    m.current.rotation.y = rot[1] + t * spd * 0.18
    m.current.position.y = pos[1] + Math.sin(t * spd * 0.4 + phase) * 0.4
  })
  return (
    <mesh ref={m} position={pos} rotation={rot}>
      <torusGeometry args={[1.6, 0.018, 8, 64]} />
      <meshStandardMaterial color="#C6A15B" emissive="#C6A15B" emissiveIntensity={0.25}
        transparent opacity={0.22} metalness={0.9} roughness={0.2} />
    </mesh>
  )
}

// ── Particles ────────────────────────────────────────────────────────────────
function Particles({ count = 100 }) {
  const m = useRef()
  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 18
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
      spd[i] = 0.15 + Math.random() * 0.4
    }
    return { positions: pos, speeds: spd }
  }, [count])

  useFrame(({ clock }) => {
    if (!m.current) return
    const t = clock.getElapsedTime()
    const pos = m.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i] * 0.003
      pos[i * 3]     += Math.sin(t * 0.25 + i) * 0.001
      if (pos[i * 3 + 1] > 7) pos[i * 3 + 1] = -7
    }
    m.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={m}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#E8CFC8" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  )
}

// ── Scene content ─────────────────────────────────────────────────────────────
function SceneContent({ mx, my, isMobile, reduced }) {
  const group = useRef()
  useFrame(({ clock }) => {
    if (!group.current || reduced) return
    group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.04) * 0.03
  })

  const pc = isMobile ? 45 : 100
  const petals = isMobile ? 7 : 16

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 4]}  intensity={0.5} color="#F7F3EE" />
      <directionalLight position={[-5, -3, -4]} intensity={0.2} color="#E8CFC8" />
      <pointLight position={[0, 1, 3]} intensity={0.7} color="#C6A15B" distance={14} />
      <CameraRig mx={mx} my={my} />
      <group ref={group}>
        <GlowSphere pos={[-5, 1.5, -4]}   color="#E8CFC8" r={1.6} spd={0.18} phase={0} />
        <GlowSphere pos={[5, -1, -5]}     color="#B98289" r={2.0} spd={0.13} phase={1.4} />
        <GlowSphere pos={[0, 3.5, -6]}    color="#F7F3EE" r={1.1} spd={0.22} phase={2.8} />
        <GlowSphere pos={[-3, -2.5, -3]}  color="#C6A15B" r={0.7} spd={0.28} phase={0.9} />
        <Ring pos={[2, 0.5, -4]}   rot={[Math.PI/4, 0, Math.PI/6]}   spd={0.1} phase={0} />
        <Ring pos={[-3, 1, -5]}    rot={[Math.PI/3, Math.PI/5, 0]}   spd={0.08} phase={1.5} />
        {!reduced && <FloatingPetals count={petals} />}
        <Particles count={pc} />
      </group>
    </>
  )
}

export default function HeroScene({ mx, my }) {
  const reduced  = useReducedMotion()
  const isMobile = useIsMobile()

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 58 }}
      dpr={[1, isMobile ? 1.2 : 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      <AdaptiveDpr pixelated />
      <Suspense fallback={null}>
        <SceneContent mx={mx} my={my} isMobile={isMobile} reduced={reduced} />
      </Suspense>
    </Canvas>
  )
}
