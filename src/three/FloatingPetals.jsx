import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Single petal mesh — a flat ellipsoid with slight curve
function Petal({ position, rotation, scale, speed, phase }) {
  const mesh = useRef()

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    mesh.current.position.y = position[1] + Math.sin(t * speed + phase) * 0.8
    mesh.current.position.x = position[0] + Math.cos(t * speed * 0.6 + phase) * 0.4
    mesh.current.rotation.z = rotation[2] + Math.sin(t * speed * 0.5 + phase) * 0.3
    mesh.current.rotation.y = t * speed * 0.4
  })

  return (
    <mesh ref={mesh} position={position} rotation={rotation} scale={scale}>
      <sphereGeometry args={[1, 8, 4]} />
      <meshStandardMaterial
        color="#e8d5a3"
        transparent
        opacity={0.25}
        roughness={0.8}
        metalness={0.1}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

export default function FloatingPetals({ count = 18 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4 - 2,
      ],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ],
      scale: [
        0.12 + Math.random() * 0.18,
        0.22 + Math.random() * 0.12,
        0.04 + Math.random() * 0.04,
      ],
      speed: 0.15 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
    }))
  }, [count])

  return (
    <group>
      {petals.map(p => (
        <Petal key={p.id} {...p} />
      ))}
    </group>
  )
}
