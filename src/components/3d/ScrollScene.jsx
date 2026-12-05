import { lazy, Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import SceneCanvas, { WebGLFallback } from './SceneCanvas';

gsap.registerPlugin(ScrollTrigger);

const WireframeSphere = lazy(() => import('./WireframeSphere'));
const FloatingGeometry = lazy(() => import('./FloatingGeometry'));
const EnergyPortal = lazy(() => import('./EnergyPortal'));

export default function ScrollScene({
  variant = 'wireframe-globe', // 'wireframe-globe' | 'metallic-rings' | 'energy-rings'
  compact = false,
  label = '3D section transition',
}) {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`scroll-scene-bridge ${compact ? 'is-compact' : ''}`}
      aria-hidden="true"
    >
      <div className="scroll-scene-canvas-wrap">
        <SceneCanvas
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          disableOnMobile
          fallbackLabel={label}
        >
          <Suspense fallback={null}>
            {variant === 'wireframe-globe' && (
              <WireframeSphere scrollProgressRef={progressRef} />
            )}
            {variant === 'metallic-rings' && (
              <FloatingGeometry variant="rings" scrollProgressRef={progressRef} />
            )}
            {variant === 'energy-rings' && (
              <EnergyPortal variant="energy-rings" scrollProgressRef={progressRef} />
            )}
          </Suspense>
        </SceneCanvas>
      </div>
    </div>
  );
}

export { WebGLFallback };
