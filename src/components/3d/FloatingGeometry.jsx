import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import ParticleField from './ParticleField';

function RingsTransitionScene({ scrollProgressRef }) {
  const groupRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const ringCRef = useRef(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = scrollProgressRef?.current || 0;
    const scaleBoost = 0.78 + Math.sin(p * Math.PI) * 0.42;

    if (groupRef.current) {
      groupRef.current.scale.setScalar(scaleBoost);
      groupRef.current.rotation.z = p * 0.85;
    }
    if (ringARef.current) {
      ringARef.current.rotation.x += dt * 0.48;
      ringARef.current.rotation.y += dt * 0.24;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= dt * 0.55;
      ringBRef.current.rotation.z += dt * 0.22;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x -= dt * 0.32;
      ringCRef.current.rotation.z -= dt * 0.4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} color="#d8b4fe" />
      <directionalLight position={[4, 4, 4]} intensity={1.6} color="#ffffff" />
      <pointLight position={[0, 0, 2.5]} intensity={2.4} color="#c77dff" />

      <Environment resolution={64}>
        <Lightformer
          form="ring"
          intensity={2}
          color="#e0aaff"
          scale={[5, 5, 1]}
          position={[0, 3, -2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#60a5fa"
          scale={[5, 2, 1]}
          position={[-4, -1, 2]}
          target={[0, 0, 0]}
        />
      </Environment>

      <group ref={groupRef}>
        <mesh ref={ringARef}>
          <torusGeometry args={[1.45, 0.045, 18, 96]} />
          <meshStandardMaterial color="#e2d9f3" metalness={0.94} roughness={0.14} />
        </mesh>

        <mesh ref={ringBRef} rotation={[Math.PI / 3, 0.5, 0]}>
          <torusGeometry args={[1.12, 0.036, 16, 84]} />
          <meshStandardMaterial
            color="#c77dff"
            emissive="#9d4edd"
            emissiveIntensity={0.75}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[-Math.PI / 4, 0.3, 0.4]}>
          <torusGeometry args={[0.78, 0.028, 14, 72]} />
          <meshStandardMaterial
            color="#93c5fd"
            emissive="#60a5fa"
            emissiveIntensity={0.6}
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>

        <ParticleField
          count={96}
          radius={2.6}
          color="#e0aaff"
          size={0.042}
          scrollProgressRef={scrollProgressRef}
          behavior="converge"
          speed={0.22}
        />
      </group>
    </>
  );
}

const ORBIT_NODES = [
  { radius: 1.55, speed: 0.45, phase: 0.0, yAmp: 0.16, color: '#c77dff', shape: 'octa' },
  { radius: 1.95, speed: -0.34, phase: 1.3, yAmp: 0.22, color: '#60a5fa', shape: 'ico' },
  { radius: 2.35, speed: 0.28, phase: 2.5, yAmp: 0.18, color: '#e0aaff', shape: 'box' },
  { radius: 2.65, speed: -0.24, phase: 3.9, yAmp: 0.24, color: '#a855f7', shape: 'dodeca' },
  { radius: 3.0, speed: 0.2, phase: 5.1, yAmp: 0.14, color: '#38bdf8', shape: 'torus' },
];

function OrbitalTechScene() {
  const coreRef = useRef(null);
  const nodeRefs = useRef([]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.45;
      coreRef.current.rotation.x += dt * 0.18;
    }

    ORBIT_NODES.forEach((cfg, idx) => {
      const mesh = nodeRefs.current[idx];
      if (!mesh) return;
      const angle = t * cfg.speed + cfg.phase;
      mesh.position.x = Math.cos(angle) * cfg.radius;
      mesh.position.z = Math.sin(angle) * cfg.radius * 0.65;
      mesh.position.y = Math.sin(angle * 1.4) * cfg.yAmp;
      mesh.rotation.x += dt * 0.7;
      mesh.rotation.y += dt * 0.9;
    });
  });

  return (
    <>
      <ambientLight intensity={0.5} color="#e9d5ff" />
      <directionalLight position={[4, 4, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[0, 0, 1]} intensity={2.8} color="#c77dff" distance={9} />

      {/* Central glowing purple core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.56, 1]} />
        <meshStandardMaterial
          color="#e0aaff"
          emissive="#9d4edd"
          emissiveIntensity={1.15}
          metalness={0.78}
          roughness={0.18}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.74, 24, 24]} />
        <meshBasicMaterial color="#c77dff" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Orbital track ellipses */}
      {[1.55, 2.25, 2.95].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2 - 0.18, 0.08 * i, 0]}>
          <torusGeometry args={[r, 0.008, 8, 96]} />
          <meshBasicMaterial color="#c77dff" transparent opacity={0.26} />
        </mesh>
      ))}

      {/* 5 Category geometric nodes */}
      {ORBIT_NODES.map((cfg, idx) => (
        <mesh
          key={cfg.phase}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
        >
          {cfg.shape === 'octa' && <octahedronGeometry args={[0.17, 0]} />}
          {cfg.shape === 'ico' && <icosahedronGeometry args={[0.16, 0]} />}
          {cfg.shape === 'box' && <boxGeometry args={[0.23, 0.23, 0.23]} />}
          {cfg.shape === 'dodeca' && <dodecahedronGeometry args={[0.16, 0]} />}
          {cfg.shape === 'torus' && <torusGeometry args={[0.14, 0.048, 12, 32]} />}
          <meshStandardMaterial
            color={cfg.color}
            emissive={cfg.color}
            emissiveIntensity={0.65}
            metalness={0.82}
            roughness={0.18}
          />
        </mesh>
      ))}

      <ParticleField count={88} radius={3.1} color="#c77dff" size={0.036} speed={0.16} />
    </>
  );
}

export default function FloatingGeometry({ variant = 'rings', scrollProgressRef = null }) {
  if (variant === 'orbital-tech') {
    return <OrbitalTechScene />;
  }
  return <RingsTransitionScene scrollProgressRef={scrollProgressRef} />;
}
