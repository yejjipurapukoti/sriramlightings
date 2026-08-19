import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function GlowSphere({ position, color, radius, speed, phase }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    meshRef.current.position.y = position[1] + Math.sin(t * speed + phase) * 0.6
    meshRef.current.position.x = position[0] + Math.cos(t * speed * 0.7 + phase) * 0.3
    // Subtle scale pulse
    const s = 1 + Math.sin(t * speed * 1.5 + phase) * 0.08
    meshRef.current.scale.setScalar(s)
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[radius, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        transparent
        opacity={0.18}
        roughness={0}
        metalness={0.2}
      />
    </mesh>
  )
}

export default function GlowSpheres() {
  const spheres = useMemo(() => [
    { id: 0, position: [-5, 2, -3], color: '#c9a96e', radius: 1.4, speed: 0.2, phase: 0 },
    { id: 1, position: [5, -1.5, -4], color: '#b76e79', radius: 1.8, speed: 0.15, phase: 1.2 },
    { id: 2, position: [0, 3, -5], color: '#e8d5a3', radius: 1.0, speed: 0.25, phase: 2.4 },
    { id: 3, position: [-3, -3, -2], color: '#c9a96e', radius: 0.7, speed: 0.3, phase: 0.8 },
    { id: 4, position: [4, 3.5, -3], color: '#f2c4ce', radius: 0.9, speed: 0.18, phase: 3.6 },
  ], [])

  return (
    <group>
      {spheres.map(s => <GlowSphere key={s.id} {...s} />)}
    </group>
  )
}
