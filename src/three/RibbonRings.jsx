import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Ring({ position, rotation, radius, tube, color, speed, phase }) {
  const mesh = useRef()

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    mesh.current.rotation.x = rotation[0] + t * speed * 0.3
    mesh.current.rotation.y = rotation[1] + t * speed * 0.2
    mesh.current.position.y = position[1] + Math.sin(t * speed * 0.5 + phase) * 0.5
  })

  return (
    <mesh ref={mesh} position={position} rotation={rotation}>
      <torusGeometry args={[radius, tube, 8, 64]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        transparent
        opacity={0.2}
        roughness={0.4}
        metalness={0.8}
        wireframe={false}
      />
    </mesh>
  )
}

export default function RibbonRings() {
  const rings = useMemo(() => [
    {
      id: 0,
      position: [2, 0.5, -4],
      rotation: [Math.PI / 4, 0, Math.PI / 6],
      radius: 1.8,
      tube: 0.02,
      color: '#c9a96e',
      speed: 0.12,
      phase: 0,
    },
    {
      id: 1,
      position: [-3, 1, -5],
      rotation: [Math.PI / 3, Math.PI / 5, 0],
      radius: 2.4,
      tube: 0.015,
      color: '#e8d5a3',
      speed: 0.09,
      phase: 1.5,
    },
    {
      id: 2,
      position: [1, -2, -3],
      rotation: [0, Math.PI / 4, Math.PI / 3],
      radius: 1.2,
      tube: 0.025,
      color: '#b76e79',
      speed: 0.16,
      phase: 3,
    },
  ], [])

  return (
    <group>
      {rings.map(r => <Ring key={r.id} {...r} />)}
    </group>
  )
}
