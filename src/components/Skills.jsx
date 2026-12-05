import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cloud, Cpu, Layers, Trophy, Wrench } from 'lucide-react';
import { codingHighlight, skillCategories } from '../data/skills';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import SceneCanvas from './3d/SceneCanvas';

const FloatingGeometry = lazy(() => import('./3d/FloatingGeometry'));

const CATEGORY_ICONS = {
  code: Code2,
  layers: Layers,
  cloud: Cloud,
  wrench: Wrench,
  cpu: Cpu,
};

export default function Skills() {
  const reducedMotion = useReducedMotionSafe();
  const [activeTab, setActiveTab] = useState('all');

  const visibleCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">
            My Technical <span className="accent">Arsenal.</span>
          </h2>
        </motion.div>

        <motion.div
          className="skills-dashboard glow-border-animated"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <div className="skills-orbital-stage" aria-label="Orbital 3D technology system">
            <SceneCanvas
              camera={{ position: [0, 1.35, 6.2], fov: 40 }}
              disableOnMobile
              fallbackLabel="Orbital technology core"
            >
              <Suspense fallback={null}>
                <FloatingGeometry variant="orbital-tech" />
              </Suspense>
            </SceneCanvas>
            <div className="skills-orbital-caption">
              <span>ORBITAL.TECH_CORE // 5 CATEGORIES</span>
              <span>INTERACTIVE STACK MATRIX</span>
            </div>
          </div>

          <div className="skills-topbar">
            <div className="skills-tabs" role="tablist" aria-label="Skill categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                className={`skill-tab ${activeTab === 'all' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All Modules
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === cat.id}
                  className={`skill-tab ${activeTab === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(cat.id)}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>

            <div className="leetcode-pill">
              <Trophy size={16} aria-hidden="true" />
              <span>{codingHighlight.badge}</span>
            </div>
          </div>

          <div className="skills-categories-grid">
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.iconKey] || Code2;
              return (
                <motion.div
                  key={category.id}
                  className="skill-category-card"
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                >
                  <div className="skill-cat-head">
                    <div className="skill-cat-title-wrap">
                      <span className="skill-cat-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <h3 className="skill-cat-title">{category.title}</h3>
                    </div>
                    <span className="skill-cat-count">{category.items.length} items</span>
                  </div>

                  <div className="skill-items-grid">
                    {category.items.map((skill) => (
                      <span key={skill} className="skill-chip">
                        <span className="skill-chip-dot" aria-hidden="true" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
