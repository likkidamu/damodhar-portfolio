'use client'

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 6000

// Generate positions on a sphere surface
function spherePositions(count, radius = 2) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(2 * Math.random() - 1)
    const theta = 2 * Math.PI * Math.random()
    positions[i * 3 + 0] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)
  }
  return positions
}

// Generate positions on a torus
function torusPositions(count, R = 2, r = 0.7) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const u = Math.random() * 2 * Math.PI
    const v = Math.random() * 2 * Math.PI
    positions[i * 3 + 0] = (R + r * Math.cos(v)) * Math.cos(u)
    positions[i * 3 + 1] = (R + r * Math.cos(v)) * Math.sin(u)
    positions[i * 3 + 2] = r * Math.sin(v)
  }
  return positions
}

// Generate DNA helix positions
function dnaPositions(count) {
  const positions = new Float32Array(count * 3)
  const half = count / 2
  for (let i = 0; i < count; i++) {
    const t = (i % half) / half
    const angle = t * Math.PI * 8
    const y = (t - 0.5) * 6
    const strand = i < half ? 0 : Math.PI
    const radius = 1.2
    positions[i * 3 + 0] = radius * Math.cos(angle + strand)
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = radius * Math.sin(angle + strand)
  }
  return positions
}

// Generate brain-like positions (noisy sphere)
function brainPositions(count) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(2 * Math.random() - 1)
    const theta = 2 * Math.PI * Math.random()
    const noise = 0.4 * Math.sin(phi * 6) * Math.cos(theta * 4)
    const r = 2 + noise
    positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75
    positions[i * 3 + 2] = r * Math.cos(phi)
  }
  return positions
}

function Particles({ mouse }) {
  const pointsRef = useRef()
  const clockRef = useRef(new THREE.Clock())
  const morphIndex = useRef(0)
  const morphProgress = useRef(0)

  const shapes = useMemo(() => [
    spherePositions(PARTICLE_COUNT),
    brainPositions(PARTICLE_COUNT),
    torusPositions(PARTICLE_COUNT),
    dnaPositions(PARTICLE_COUNT),
  ], [])

  const currentPositions = useMemo(() => new Float32Array(PARTICLE_COUNT * 3), [])
  const colors = useMemo(() => {
    const c = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Mix cyan and purple
      const t = Math.random()
      c[i * 3 + 0] = t < 0.6 ? 0.0 : 0.545   // R
      c[i * 3 + 1] = t < 0.6 ? 0.831 : 0.361  // G
      c[i * 3 + 2] = t < 0.6 ? 1.0 : 0.965    // B
    }
    return c
  }, [])

  useFrame(() => {
    const elapsed = clockRef.current.getElapsedTime()
    morphProgress.current += 0.003

    if (morphProgress.current >= 1) {
      morphProgress.current = 0
      morphIndex.current = (morphIndex.current + 1) % shapes.length
    }

    const from = shapes[morphIndex.current]
    const to = shapes[(morphIndex.current + 1) % shapes.length]
    const t = smoothstep(morphProgress.current)

    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
      currentPositions[i] = from[i] + (to[i] - from[i]) * t
    }

    // Add subtle noise displacement
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3
      const noise = 0.02 * Math.sin(elapsed * 1.5 + i * 0.01)
      currentPositions[idx + 0] += noise * Math.sin(i)
      currentPositions[idx + 1] += noise * Math.cos(i)
      currentPositions[idx + 2] += noise * Math.sin(i * 0.5)
    }

    if (pointsRef.current) {
      pointsRef.current.geometry.attributes.position.needsUpdate = true
      // Slow rotation
      pointsRef.current.rotation.y = elapsed * 0.1
      pointsRef.current.rotation.x = elapsed * 0.04

      // Mouse influence — tilt slightly toward mouse
      if (mouse.current) {
        pointsRef.current.rotation.y += mouse.current.x * 0.3
        pointsRef.current.rotation.x += mouse.current.y * 0.15
      }
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={currentPositions}
          count={PARTICLE_COUNT}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={PARTICLE_COUNT}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function smoothstep(t) {
  return t * t * (3 - 2 * t)
}

function Scene({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8b5cf6" />
      <Particles mouse={mouse} />
    </>
  )
}

export default function ParticleBlob() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <Scene mouse={mouse} />
    </Canvas>
  )
}
