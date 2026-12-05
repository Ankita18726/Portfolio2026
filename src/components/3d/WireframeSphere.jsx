import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import ParticleField from './ParticleField';

export default function WireframeSphere({ scrollProgressRef }) {
  const groupRef = useRef(null);

  // Fibonacci lattice surface points + thin glowing connection arcs
  const { nodePositions, lineGeometry } = useMemo(() => {
    const numPoints = 18;
    const radius = 1.45;
    const pts = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radius,
          y * radius,
          Math.sin(theta) * r * radius
        )
      );
    }

    const lineCoords = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.38) {
          lineCoords.push(pts[i].x, pts[i].y, pts[i].z);
          lineCoords.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    return { nodePositions: pts, lineGeometry: geom };
  }, []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const p = scrollProgressRef?.current || 0;

    groupRef.current.rotation.y += dt * 0.24;
    groupRef.current.rotation.z = -0.18 + p * 0.45;
    // Scroll sideways drift across the transition bridge
    groupRef.current.position.x = (p - 0.5) * 3.2;
    groupRef.current.position.y = Math.sin(p * Math.PI) * 0.22;
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#d8b4fe" />
      <pointLight position={[3, 2, 4]} intensity={2} color="#c77dff" />
      <pointLight position={[-3, -2, 2]} intensity={1.4} color="#60a5fa" />

      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[1.42, 2]} />
          <meshBasicMaterial color="#9d4edd" wireframe transparent opacity={0.28} />
        </mesh>

        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#e0aaff" transparent opacity={0.55} />
        </lineSegments>

        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#60a5fa' : '#e0aaff'}
              emissive={idx % 3 === 0 ? '#38bdf8' : '#c77dff'}
              emissiveIntensity={1.2}
            />
          </mesh>
        ))}

        <ParticleField count={64} radius={2.5} color="#93c5fd" size={0.032} speed={0.1} />
      </group>
    </>
  );
}
