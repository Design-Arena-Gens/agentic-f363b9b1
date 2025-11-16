'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function DoctorModel() {
  const groupRef = useRef()
  const headRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.1
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.5) * 0.15
      headRef.current.position.y = 1.3 + Math.sin(t * 2) * 0.02
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.8, 0]}>
      {/* Body - White coat */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.5, 1, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Lab coat buttons */}
      {[0.7, 0.5, 0.3].map((y, i) => (
        <mesh key={i} position={[0, y, 0.41]} castShadow>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial color="#4a90e2" />
        </mesh>
      ))}

      {/* Inner shirt */}
      <mesh position={[0, 0.8, 0.35]} castShadow>
        <boxGeometry args={[0.3, 0.3, 0.05]} />
        <meshStandardMaterial color="#4a90e2" />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.13, 0.15, 16]} />
        <meshStandardMaterial color="#f4c2a8" />
      </mesh>

      {/* Head */}
      <group ref={headRef}>
        <mesh position={[0, 1.3, 0]} castShadow>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color="#f4c2a8" />
        </mesh>

        {/* Eyes */}
        <mesh position={[-0.1, 1.35, 0.22]} castShadow>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        <mesh position={[0.1, 1.35, 0.22]} castShadow>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#000000" />
        </mesh>

        {/* Glasses */}
        <mesh position={[-0.1, 1.35, 0.23]}>
          <torusGeometry args={[0.06, 0.01, 16, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0.1, 1.35, 0.23]}>
          <torusGeometry args={[0.06, 0.01, 16, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.35, 0.23]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.01, 0.01, 0.08, 8]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Smile */}
        <mesh position={[0, 1.22, 0.24]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.08, 0.015, 8, 32, Math.PI]} />
          <meshStandardMaterial color="#000000" />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 1.45, -0.05]} castShadow>
          <sphereGeometry args={[0.26, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#2c1810" />
        </mesh>
      </group>

      {/* Left Arm */}
      <group position={[-0.45, 0.6, 0]} rotation={[0, 0, 0.3]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.6, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, -0.35, 0]} castShadow>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#f4c2a8" />
        </mesh>
      </group>

      {/* Right Arm - holding stethoscope */}
      <group position={[0.45, 0.6, 0]} rotation={[0, 0, -0.3]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.6, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, -0.35, 0]} castShadow>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#f4c2a8" />
        </mesh>

        {/* Stethoscope */}
        <mesh position={[0.1, -0.3, 0.1]} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[0.15, 0.015, 16, 32, Math.PI * 1.5]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[0.15, -0.5, 0.1]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      </group>

      {/* Legs */}
      <mesh position={[-0.15, -0.2, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 16]} />
        <meshStandardMaterial color="#2c3e50" />
      </mesh>
      <mesh position={[0.15, -0.2, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 16]} />
        <meshStandardMaterial color="#2c3e50" />
      </mesh>

      {/* Shoes */}
      <mesh position={[-0.15, -0.6, 0.05]} castShadow>
        <boxGeometry args={[0.15, 0.08, 0.25]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.15, -0.6, 0.05]} castShadow>
        <boxGeometry args={[0.15, 0.08, 0.25]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Pocket with pen */}
      <mesh position={[-0.2, 0.8, 0.41]} castShadow>
        <boxGeometry args={[0.15, 0.2, 0.02]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[-0.2, 0.95, 0.42]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.15, 8]} />
        <meshStandardMaterial color="#e74c3c" />
      </mesh>
    </group>
  )
}
