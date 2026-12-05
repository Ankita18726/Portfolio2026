import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const BOOT_LOGS = [
  'INITIALIZING PORTFOLIO...',
  'LOADING DEVELOPER PROFILE...',
  'CONNECTING TO DIGITAL UNIVERSE...',
  'SYSTEM READY.',
];

export default function Preloader({ onComplete }) {
  const reducedMotion = useReducedMotionSafe();
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [visibleLines, setVisibleLines] = useState(reducedMotion ? BOOT_LOGS.length : 1);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => {
        setIsVisible(false);
        onComplete?.();
      }, 240);
      return () => window.clearTimeout(quickTimer);
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 7) + 4);
      setProgress(current);

      if (current >= 25) setVisibleLines((n) => Math.max(n, 2));
      if (current >= 62) setVisibleLines((n) => Math.max(n, 3));
      if (current >= 95) setVisibleLines(4);

      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setIsVisible(false);
          onComplete?.();
        }, 360);
      }
    }, 52);

    return () => window.clearInterval(interval);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-label="Loading Ankita Gadre portfolio"
        >
          <div className="preloader-grid" aria-hidden="true" />
          <div className="preloader-card">
            <div className="preloader-top">
              <div className="preloader-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>ankita.dev // boot_sequence</span>
            </div>

            <div className="preloader-logs">
              {BOOT_LOGS.slice(0, visibleLines).map((line, index) => {
                const isLast = index === BOOT_LOGS.length - 1;
                const isCurrent = index === visibleLines - 1;
                return (
                  <motion.div
                    key={line}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`preloader-log-line ${isLast ? 'is-ready' : isCurrent ? 'is-active' : ''}`}
                  >
                    <span className="preloader-prefix">&gt;</span>
                    <span>{line}</span>
                  </motion.div>
                );
              })}
            </div>

            <div className="preloader-progress-wrap">
              <div className="preloader-progress-meta">
                <span>DIGITAL_UNIVERSE_BOOT</span>
                <span className="preloader-progress-pct">{progress}%</span>
              </div>
              <div className="preloader-bar" aria-hidden="true">
                <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
