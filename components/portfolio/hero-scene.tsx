'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const BLUE = '#4f8cff'
const CYAN = '#5ee1f2'
const VIOLET = '#9b87f5'

/** Nested wireframe solids doing a slow 360° turn, nudged by the pointer */
function Core() {
  const outer = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (outer.current) {
      outer.current.rotation.y += delta * 0.18
      outer.current.rotation.x += delta * 0.06
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.35
      inner.current.rotation.z += delta * 0.12
    }
    if (ring.current) ring.current.rotation.z += delta * 0.1
    if (group.current) {
      // Mouse-responsive parallax, eased so it never snaps
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.25, 0.05)
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.35, 0.05)
    }
  })

  return (
    <group ref={group}>
      <mesh ref={outer}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[1.1, 0]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[3, 0.006, 8, 160]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.02
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={CYAN} size={0.03} sizeAttenuation transparent opacity={0.7} />
    </points>
  )
}

export default function HeroScene({ particleCount = 600 }: { particleCount?: number }) {
  const wrapper = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)

  // Stop rendering once the hero scrolls away to save battery on phones
  useEffect(() => {
    const el = wrapper.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={wrapper} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <Core />
        <Particles count={particleCount} />
      </Canvas>
    </div>
  )
}
