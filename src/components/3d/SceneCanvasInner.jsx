import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';

export default function SceneCanvasInner({ camera, isMobile, inView, children }) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={camera}
      frameloop={inView ? 'always' : 'demand'}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}
