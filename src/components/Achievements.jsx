import { motion } from 'framer-motion';
import { Award, Cpu, Globe, HeartHandshake, Megaphone, Sparkles, Trophy, Users } from 'lucide-react';
import { profileData } from '../data/profile';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import ScrollReveal from './animations/ScrollReveal';

const ICONS = {
  megaphone: Megaphone,
  globe: Globe,
  sparkles: Sparkles,
  heart: HeartHandshake,
  award: Award,
  cpu: Cpu,
  trophy: Trophy,
};

export default function Achievements() {
  const reducedMotion = useReducedMotionSafe();

  return (
    <section id="achievements" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">Community &amp; Milestones</span>
          <h2 className="section-title">
            Beyond <span className="accent">Development.</span>
          </h2>
        </motion.div>

        <ScrollReveal className="achievements-split" staggerSelector=".achievement-card">
          <div>
            <h3 className="achievements-column-title">
              <Users size={16} aria-hidden="true" />
              <span>Leadership &amp; Campus Roles</span>
            </h3>
            <div className="achievements-cards">
              {profileData.leadership.map((item, idx) => {
                const Icon = ICONS[item.iconKey] || Sparkles;
                return (
                  <motion.div
                    key={`${item.role}-${item.organization}`}
                    className="glass-panel glow-border-animated achievement-card"
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                  >
                    <div className="achievement-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="achievement-title">{item.role}</h4>
                      <div className="achievement-org">{item.organization}</div>
                      <p className="achievement-desc">{item.summary}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="achievements-column-title">
              <Trophy size={16} aria-hidden="true" />
              <span>Certifications &amp; Achievements</span>
            </h3>
            <div className="achievements-cards">
              {profileData.certifications.map((cert, idx) => {
                const Icon = ICONS[cert.iconKey] || Award;
                return (
                  <motion.div
                    key={cert.title}
                    className="glass-panel glow-border-animated achievement-card"
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                  >
                    <div className="achievement-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="achievement-title">{cert.title}</h4>
                      <div className="achievement-org">{cert.issuer}</div>
                      <p className="achievement-desc">{cert.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
