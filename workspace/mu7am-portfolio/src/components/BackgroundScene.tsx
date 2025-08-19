import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Stars } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

type AnimatedMeshProps = {
  color: string
  position: [number, number, number]
  scale?: number
}

function AnimatedTorus({ color, position, scale = 1 }: AnimatedMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = t * 0.25
    meshRef.current.rotation.y = t * 0.15
    meshRef.current.position.y = position[1] + Math.sin(t + position[0]) * 0.4
  })
  return (
    <Float floatIntensity={1.2} speed={2} rotationIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <torusKnotGeometry args={[1, 0.35, 128, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.3} metalness={0.2} roughness={0.2} />
      </mesh>
    </Float>
  )
}

function FloatingIcosahedron({ color, position, scale = 1 }: AnimatedMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = t * 0.4
    meshRef.current.rotation.z = t * 0.2
    meshRef.current.position.x = position[0] + Math.cos(t + position[2]) * 0.4
  })
  return (
    <Float floatIntensity={1} speed={1.8} rotationIntensity={0.6}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} metalness={0.1} roughness={0.3} />
      </mesh>
    </Float>
  )
}

function BitsField() {
  // A field of tiny boxes that gently rotate, like binary bits floating around
  const count = 250
  const positions = useMemo(() => {
    const data: Array<[number, number, number]> = []
    for (let i = 0; i < count; i++) {
      const r = 12 + Math.random() * 18
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      data.push([x, y, z])
    }
    return data
  }, [])

  const groupRef = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.05
    groupRef.current.rotation.x = Math.sin(t * 0.05) * 0.1
  })

  return (
    <group ref={groupRef}>
      {positions.map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} scale={0.08}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.6} metalness={0.1} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

export function BackgroundScene() {
  return (
    <Canvas gl={{ antialias: true }} dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 60 }}>
      <color attach="background" args={["#02030f"]} />
      <fog attach="fog" args={["#02030f", 20, 60]} />
      <ambientLight intensity={0.1} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#88ccff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.8} color="#ff66cc" />

      <Suspense fallback={null}>
        <Stars radius={120} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />
        <BitsField />
        <AnimatedTorus color="#7df9ff" position={[ -5, 1.5, -2 ]} scale={1.2} />
        <AnimatedTorus color="#ff71ce" position={[ 6, -0.5, 1 ]} scale={0.9} />
        <FloatingIcosahedron color="#b967ff" position={[ 1, 3.5, -1 ]} scale={1.1} />
        <FloatingIcosahedron color="#ffd319" position={[ -2.5, -2.5, -3 ]} scale={1.6} />

        <EffectComposer>
          <Bloom intensity={1.2} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      </Suspense>

      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  )
}

