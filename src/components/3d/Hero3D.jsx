import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import ParticleField from './ParticleField';

function HeroCoreObject({ scrollProgressRef }) {
  const rootRef = useRef(null);
  const coreRef = useRef(null);
  const glassRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const entranceRef = useRef(0.35);

  useEffect(() => {
    return () => {
      // Geometry/materials managed by R3F are auto-disposed on unmount
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    entranceRef.current += (1 - entranceRef.current) * Math.min(1, dt * 3.4);

    const scrollP = scrollProgressRef?.current || 0;

    if (rootRef.current) {
      const targetScale = entranceRef.current * (1 - scrollP * 0.28);
      rootRef.current.scale.setScalar(Math.max(0.2, targetScale));
      rootRef.current.position.z = -scrollP * 3.4;
      rootRef.current.position.y = -scrollP * 0.45;

      // Subtle mouse-responsive tilt
      const px = state.pointer.x * 0.28;
      const py = state.pointer.y * 0.22;
      rootRef.current.rotation.y += (px - rootRef.current.rotation.y) * Math.min(1, dt * 4);
      rootRef.current.rotation.x += (-py - rootRef.current.rotation.x) * Math.min(1, dt * 4);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.35;
      coreRef.current.rotation.z += dt * 0.14;
    }

    if (glassRef.current) {
      glassRef.current.rotation.y -= dt * 0.22;
      glassRef.current.rotation.x += dt * 0.16;
    }

    const ringExpand = 1 + scrollP * 0.72;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.42;
      ring1Ref.current.scale.setScalar(ringExpand);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= dt * 0.34;
      ring2Ref.current.rotation.z += dt * 0.18;
      ring2Ref.current.scale.setScalar(ringExpand * 1.04);
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += dt * 0.28;
      ring3Ref.current.scale.setScalar(ringExpand * 1.08);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#d8b4fe" />
      <directionalLight position={[4, 5, 4]} intensity={1.8} color="#f3e8ff" />
      <pointLight position={[-4, -2, 3]} intensity={2.6} color="#c77dff" distance={12} />
      <pointLight position={[3, -3, -2]} intensity={1.8} color="#60a5fa" distance={10} />

      {/* Procedural studio reflections (zero external HDR fetch) */}
      <Environment resolution={128}>
        <Lightformer
          form="ring"
          intensity={2.4}
          color="#e0aaff"
          scale={[6, 6, 1]}
          position={[0, 4, -3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#60a5fa"
          scale={[6, 2, 1]}
          position={[-5, 1, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#ffffff"
          scale={[5, 2, 1]}
          position={[5, -2, 3]}
          target={[0, 0, 0]}
        />
      </Environment>

      <group ref={rootRef}>
        <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.38}>
          {/* Metallic chrome geometric core */}
          <mesh ref={coreRef}>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshStandardMaterial
              color="#d8ccf0"
              metalness={0.94}
              roughness={0.14}
              envMapIntensity={1.6}
            />
          </mesh>

          {/* Translucent glass faceted shell */}
          <mesh ref={glassRef}>
            <octahedronGeometry args={[1.28, 0]} />
            <meshPhysicalMaterial
              color="#c77dff"
              metalness={0.1}
              roughness={0.12}
              transmission={0.55}
              thickness={0.4}
              transparent
              opacity={0.36}
              ior={1.45}
            />
          </mesh>

          {/* Glowing wireframe inner cage */}
          <mesh rotation={[0.4, 0.2, 0]}>
            <icosahedronGeometry args={[1.08, 0]} />
            <meshBasicMaterial color="#e0aaff" wireframe transparent opacity={0.32} />
          </mesh>

          {/* Multi-speed orbital rings */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[1.65, 0.022, 16, 96]} />
            <meshStandardMaterial
              color="#e0aaff"
              emissive="#c77dff"
              emissiveIntensity={0.85}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>

          <mesh ref={ring2Ref} rotation={[-Math.PI / 3.4, 0.55, 0]}>
            <torusGeometry args={[1.95, 0.016, 14, 96]} />
            <meshStandardMaterial
              color="#93c5fd"
              emissive="#60a5fa"
              emissiveIntensity={0.65}
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>

          <mesh ref={ring3Ref} rotation={[0.25, -Math.PI / 2.6, 0.4]}>
            <torusGeometry args={[2.22, 0.012, 12, 96]} />
            <meshBasicMaterial color="#c77dff" transparent opacity={0.48} />
          </mesh>
        </Float>

        <ParticleField
          count={110}
          radius={2.75}
          color="#e0aaff"
          size={0.042}
          scrollProgressRef={scrollProgressRef}
          behavior="expand"
          speed={0.18}
        />
      </group>
    </>
  );
}

export default function Hero3D({ scrollProgressRef }) {
  return (
    <div className="hero-3d-stage" aria-label="Interactive 3D futuristic metallic sphere">
      <div className="hero-3d-hud">
        <span className="hero-3d-tag">CORE.3D // ORBITAL_NODE</span>
        <span className="hero-3d-tag">WEBGL ACTIVE</span>
      </div>
      <SceneCanvas
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        fallbackLabel="Futuristic metallic sphere visual"
      >
        <HeroCoreObject scrollProgressRef={scrollProgressRef} />
      </SceneCanvas>
    </div>
  );
}
