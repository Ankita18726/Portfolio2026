import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

function subscribeViewport(callback) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

function getPointerDesktopSnapshot() {
  return window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
}

export default function CustomCursor() {
  const reducedMotion = useReducedMotionSafe();
  const isPointerDesktop = useSyncExternalStore(
    subscribeViewport,
    getPointerDesktopSnapshot,
    () => false
  );
  const enabled = !reducedMotion && isPointerDesktop;
  const [hovering, setHovering] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const interactiveSelector = 'a, button, input, textarea, [data-cursor="interactive"]';

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const handleOver = (e) => {
      if (e.target.closest(interactiveSelector)) {
        setHovering(true);
      }
    };

    const handleOut = (e) => {
      if (e.target.closest(interactiveSelector)) {
        setHovering(false);
      }
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`custom-cursor-dot ${hovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${hovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}
