import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import ParticleField from './ParticleField';

function EnergyRingsTransition({ scrollProgressRef }) {
  const groupRef = useRef(null);
  const ringsRef = useRef([]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = scrollProgressRef?.current || 0;

    if (groupRef.current) {
      const expand = 0.84 + p * 0.42;
      groupRef.current.scale.setScalar(expand);
    }

    ringsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const dir = idx % 2 === 0 ? 1 : -1;
      mesh.rotation.z += dt * (0.24 + idx * 0.08) * dir;
      mesh.rotation.x = 0.72 + Math.sin(p * Math.PI) * 0.22 * dir;
    });
  });

  return (
    <>
      <ambientLight intensity={0.4} color="#d8b4fe" />
      <pointLight position={[0, 1, 3]} intensity={2.2} color="#c77dff" />

      <group ref={groupRef}>
        {[0.72, 1.08, 1.44, 1.8].map((radius, idx) => (
          <mesh
            key={radius}
            ref={(el) => {
              ringsRef.current[idx] = el;
            }}
          >
            <torusGeometry args={[radius, 0.018, 14, 96]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#e0aaff' : '#93c5fd'}
              emissive={idx % 2 === 0 ? '#c77dff' : '#60a5fa'}
              emissiveIntensity={0.95 - idx * 0.14}
              transparent
              opacity={0.85 - idx * 0.12}
            />
          </mesh>
        ))}

        <ParticleField
          count={75}
          radius={2.4}
          color="#e0aaff"
          size={0.036}
          scrollProgressRef={scrollProgressRef}
          behavior="expand"
          speed={0.14}
        />
      </group>
    </>
  );
}

function ContactPortalScene() {
  const portalRef = useRef(null);
  const innerRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (portalRef.current) {
      const tx = state.pointer.x * 0.34;
      const ty = state.pointer.y * 0.24;
      portalRef.current.rotation.y += (tx - portalRef.current.rotation.y) * Math.min(1, dt * 4);
      portalRef.current.rotation.x += (-ty - portalRef.current.rotation.x) * Math.min(1, dt * 4);
    }

    if (innerRef.current) {
      innerRef.current.rotation.y += dt * 0.42;
      innerRef.current.rotation.z -= dt * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.55;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.38;
      ring2Ref.current.rotation.x += dt * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#d8b4fe" />
      <directionalLight position={[4, 4, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[0, 0, 2]} intensity={2.6} color="#c77dff" distance={9} />
      <pointLight position={[-3, -2, 2]} intensity={1.4} color="#60a5fa" />

      <Environment resolution={64}>
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#c77dff"
          scale={[5, 5, 1]}
          position={[0, 3, -3]}
          target={[0, 0, 0]}
        />
      </Environment>

      <group ref={portalRef}>
        {/* Translucent glass shell */}
        <mesh>
          <sphereGeometry args={[0.92, 32, 32]} />
          <meshPhysicalMaterial
            color="#c77dff"
            metalness={0.15}
            roughness={0.1}
            transmission={0.62}
            thickness={0.45}
            transparent
            opacity={0.42}
            ior={1.45}
          />
        </mesh>

        {/* Metallic inner icosahedron light core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.54, 1]} />
          <meshStandardMaterial
            color="#f5d0fe"
            emissive="#a855f7"
            emissiveIntensity={1.15}
            metalness={0.86}
            roughness={0.16}
          />
        </mesh>

        {/* Rotating portal rings */}
        <mesh ref={ring1Ref} rotation={[0.45, 0.25, 0]}>
          <torusGeometry args={[1.32, 0.028, 16, 96]} />
          <meshStandardMaterial
            color="#e2d9f3"
            emissive="#c77dff"
            emissiveIntensity={0.6}
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-0.65, -0.4, 0.2]}>
          <torusGeometry args={[1.6, 0.018, 14, 96]} />
          <meshStandardMaterial
            color="#93c5fd"
            emissive="#60a5fa"
            emissiveIntensity={0.65}
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>

        <ParticleField count={78} radius={2.3} color="#e0aaff" size={0.038} speed={0.18} />
      </group>
    </>
  );
}

export default function EnergyPortal({ variant = 'portal', scrollProgressRef = null }) {
  if (variant === 'energy-rings') {
    return <EnergyRingsTransition scrollProgressRef={scrollProgressRef} />;
  }
  return <ContactPortalScene />;
}
