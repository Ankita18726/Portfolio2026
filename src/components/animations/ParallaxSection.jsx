import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxSection({
  children,
  className = '',
  offset = 24,
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion || window.innerWidth < 768 || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: offset },
        {
          y: -offset,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [offset, reducedMotion]);

  return (
    <div ref={ref} className={`parallax-section ${className}`}>
      {children}
    </div>
  );
}
