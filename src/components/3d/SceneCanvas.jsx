import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

const SceneCanvasInner = lazy(() => import('./SceneCanvasInner'));

function checkWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function WebGLFallback({ label }) {
  return (
    <div className="webgl-fallback-orb" aria-label={label || '3D visual accent'}>
      <div className="webgl-fallback-ring is-outer" aria-hidden="true" />
      <div className="webgl-fallback-ring" aria-hidden="true" />
      <div className="webgl-fallback-core" aria-hidden="true" />
    </div>
  );
}

export default function SceneCanvas({
  children,
  camera = { position: [0, 0, 5.2], fov: 44 },
  className = '',
  disableOnMobile = false,
  fallbackLabel = '3D decorative scene',
}) {
  const reducedMotion = useReducedMotionSafe();
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [hasWebGL] = useState(() => checkWebGLSupport());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '240px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallback = <WebGLFallback label={fallbackLabel} />;

  if (!hasWebGL || reducedMotion || (disableOnMobile && isMobile)) {
    return (
      <div ref={containerRef} className={`scene-canvas-shell ${className}`}>
        {fallback}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`scene-canvas-shell ${className}`}>
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <SceneCanvasInner camera={camera} isMobile={isMobile} inView={inView}>
            {children}
          </SceneCanvasInner>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
