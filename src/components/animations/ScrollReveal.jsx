import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({
  children,
  className = '',
  y = 28,
  delay = 0,
  duration = 0.7,
  staggerSelector = null,
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      const targets = staggerSelector
        ? ref.current.querySelectorAll(staggerSelector)
        : ref.current;

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger: staggerSelector ? 0.08 : 0,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, duration, reducedMotion, staggerSelector, y]);

  return (
    <div ref={ref} className={`scroll-reveal-item ${className}`}>
      {children}
    </div>
  );
}
