import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, ChevronUp, TerminalSquare } from 'lucide-react';
import { experienceData } from '../data/experience';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const reducedMotion = useReducedMotionSafe();
  const sectionRef = useRef(null);
  const trackFillRef = useRef(null);
  const [expandedIds, setExpandedIds] = useState(() =>
    experienceData.reduce((acc, item) => ({ ...acc, [item.id]: true }), {})
  );

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackFillRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const toggleCard = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="section" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">
            Where I&apos;ve <span className="accent">Built &amp; Learned.</span>
          </h2>
        </motion.div>

        <div className="timeline-wrapper">
          <div className="timeline-track" aria-hidden="true">
            <div ref={trackFillRef} className="timeline-track-fill" />
          </div>

          <div className="timeline-list">
            {experienceData.map((exp, idx) => {
              const isExpanded = !!expandedIds[exp.id];
              return (
                <motion.article
                  key={exp.id}
                  className="timeline-item"
                  initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="timeline-node" aria-hidden="true">
                    <div className="timeline-node-inner" />
                  </div>

                  <div className="glass-panel glow-border-animated experience-card">
                    <div className="experience-top">
                      <div>
                        <div className="experience-index">{exp.index}</div>
                        <h3 className="experience-role">{exp.role}</h3>
                        <p className="experience-company">{exp.organization}</p>
                      </div>

                      <div className="experience-meta">
                        <span className="experience-period">{exp.period}</span>
                        <button
                          type="button"
                          className="experience-toggle"
                          onClick={() => toggleCard(exp.id)}
                          aria-expanded={isExpanded}
                        >
                          <span>{isExpanded ? 'Collapse Details' : 'Expand Details'}</span>
                          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.28 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <ul className="experience-bullets">
                            {exp.highlights.map((point) => (
                              <li key={point} className="experience-bullet">
                                <TerminalSquare
                                  size={15}
                                  className="experience-bullet-icon"
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="experience-tags">
                            {exp.tags.map((tag) => (
                              <span key={tag} className="experience-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
