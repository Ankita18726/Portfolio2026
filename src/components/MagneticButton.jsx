import { useRef, useState } from 'react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function MagneticButton({
  as = 'button',
  className = '',
  children,
  strength = 0.24,
  ...props
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotionSafe();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (reducedMotion || window.innerWidth < 1024 || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
