import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

export default function SectionTransition({ children, className = '' }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0.72, scale: 0.985 },
        {
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 88%',
            end: 'top 45%',
            scrub: 0.5,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={ref} className={`section-transition-wrap ${className}`}>
      {children}
    </div>
  );
}
