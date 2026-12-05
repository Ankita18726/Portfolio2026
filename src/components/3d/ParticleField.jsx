import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function seededValue(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function ParticleField({
  count = 120,
  radius = 2.6,
  color = '#C77DFF',
  size = 0.04,
  scrollProgressRef = null,
  behavior = 'orbit', // 'orbit' | 'expand' | 'converge'
  speed = 0.14,
}) {
  const pointsRef = useRef(null);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const effectiveCount = isMobile ? Math.max(24, Math.floor(count * 0.45)) : count;

  const basePositions = useMemo(() => {
    const arr = new Float32Array(effectiveCount * 3);
    for (let i = 0; i < effectiveCount; i++) {
      const u = seededValue(i * 3 + 1);
      const v = seededValue(i * 3 + 2);
      const w = seededValue(i * 3 + 3);
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = radius * (0.45 + 0.55 * Math.cbrt(w));

      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [effectiveCount, radius]);

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(basePositions.slice(), 3));
    return geom;
  }, [basePositions]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * speed;
    pointsRef.current.rotation.x += delta * speed * 0.35;

    if (scrollProgressRef) {
      const p = scrollProgressRef.current || 0;
      if (behavior === 'expand') {
        const s = 1 + p * 1.45;
        pointsRef.current.scale.setScalar(s);
      } else if (behavior === 'converge') {
        const s = Math.max(0.32, 1.3 - p * 0.85);
        pointsRef.current.scale.setScalar(s);
      }
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
