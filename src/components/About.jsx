import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profile';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import ParallaxSection from './animations/ParallaxSection';

export default function About() {
  const reducedMotion = useReducedMotionSafe();
  const { about, education } = profileData;

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div className="section-header" {...reveal}>
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            Beyond the <span className="accent">Code.</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div className="glass-panel glow-border-animated about-story-card" {...reveal}>
            <div className="about-visual-placeholder">
              <div className="about-avatar-frame">
                <img
                  src={profileData.avatar}
                  alt="Ankita Gadre developer illustration"
                  loading="lazy"
                />
              </div>
              <div className="about-identity-meta">
                <h3>{profileData.name}</h3>
                <p>Computer Engineering Student • Full-Stack • AI/ML</p>
              </div>
            </div>

            <div className="about-bio">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about-highlights-row">
              <div className="about-stat-box">
                <div className="about-stat-value">9.67</div>
                <div className="about-stat-label">Current CGPA</div>
              </div>
              <div className="about-stat-box">
                <div className="about-stat-value">150+</div>
                <div className="about-stat-label">LeetCode Solved</div>
              </div>
              <div className="about-stat-box">
                <div className="about-stat-value">0</div>
                <div className="about-stat-label">Active Backlogs</div>
              </div>
            </div>
          </motion.div>

          <ParallaxSection offset={16}>
            <motion.div
              className="glass-panel glow-border-animated education-card"
              {...(reducedMotion
                ? {}
                : {
                    ...reveal,
                    transition: { duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
                  })}
            >
            <div className="education-header">
              <div>
                <span className="edu-badge">
                  <GraduationCap size={14} aria-hidden="true" />
                  {education.period}
                </span>
                <h3 className="edu-school">{education.institution}</h3>
                <p className="edu-degree">{education.degree}</p>
              </div>

              <div className="edu-cgpa-pill">
                <span className="edu-cgpa-val">{education.cgpa}</span>
                <span className="edu-cgpa-label">CGPA</span>
              </div>
            </div>

            <div>
              <h4 className="edu-subblock-title">
                <BookOpen size={13} style={{ display: 'inline', marginRight: 6 }} />
                Relevant Coursework
              </h4>
              <div className="edu-coursework-grid">
                {education.coursework.map((course) => (
                  <span key={course} className="course-chip">
                    {course}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="edu-subblock-title">
                <CheckCircle2 size={13} style={{ display: 'inline', marginRight: 6 }} />
                Academic Highlights
              </h4>
              <div className="edu-milestones">
                {education.highlights.map((item) => (
                  <div className="edu-milestone" key={item.label}>
                    <span className="edu-milestone-name">{item.label}</span>
                    <span className="edu-milestone-score">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            </motion.div>
          </ParallaxSection>
        </div>
      </div>
    </section>
  );
}
