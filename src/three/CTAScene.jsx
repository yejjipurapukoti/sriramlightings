import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useIsMobile } from '../hooks/useMediaQuery'

function FloatingLight({ position, color, speed, phase }) {
  const mesh = useRef()
  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    mesh.current.position.y = position[1] + Math.sin(t * speed + phase) * 1.2
    mesh.current.position.x = position[0] + Math.cos(t * speed * 0.7 + phase) * 0.6
    const s = 1 + Math.sin(t * speed * 2 + phase) * 0.15
    mesh.current.scale.setScalar(s)
  })
  return (
    <mesh ref={mesh} position={position}>
      <sphereGeometry args={[0.25, 12, 12]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.2}
        transparent
        opacity={0.5}
        roughness={0}
      />
    </mesh>
  )
}

function CTAParticles({ count = 60 }) {
  const mesh = useRef()
  const positions = new Float32Array(count * 3)
  const speeds = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8
    speeds[i] = 0.1 + Math.random() * 0.3
  }

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    const pos = mesh.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i] * 0.004
      pos[i * 3 + 0] += Math.sin(t * 0.2 + i) * 0.001
      if (pos[i * 3 + 1] > 5) pos[i * 3 + 1] = -5
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#c9a96e" transparent opacity={0.4} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function CTASceneContent({ reducedMotion }) {
  const lights = [
    { id: 0, position: [-4, 2, 0], color: '#c9a96e', speed: 0.2, phase: 0 },
    { id: 1, position: [4, -1, -1], color: '#b76e79', speed: 0.15, phase: 2 },
    { id: 2, position: [0, 3, 1], color: '#e8d5a3', speed: 0.25, phase: 4 },
    { id: 3, position: [-2, -2, 2], color: '#c9a96e', speed: 0.18, phase: 1 },
    { id: 4, position: [3, 2, -2], color: '#f2c4ce', speed: 0.22, phase: 3 },
  ]

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 4]} intensity={0.6} color="#c9a96e" />
      {!reducedMotion && lights.map(l => <FloatingLight key={l.id} {...l} />)}
      <CTAParticles count={reducedMotion ? 20 : 60} />
    </>
  )
}

export default function CTAScene() {
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 55 }}
      dpr={[1, isMobile ? 1 : 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      <AdaptiveDpr pixelated />
      <Suspense fallback={null}>
        <CTASceneContent reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  )
}
