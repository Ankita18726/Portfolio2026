import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PROJECT_FILTER_CATEGORIES, projectsData } from '../data/projects';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const PRIMARY_CATEGORIES = ['AI / ML', 'Full-Stack', 'Cloud'];

function matchesCategory(project, selectedCategory) {
  if (selectedCategory === 'All') return true;
  const groups = Array.isArray(project.filterGroups) ? project.filterGroups : [];

  if (selectedCategory === 'Other') {
    if (groups.includes('Other')) return true;
    if (groups.length > 0) {
      return !groups.some((g) => PRIMARY_CATEGORIES.includes(g));
    }
  } else if (groups.length > 0) {
    return groups.includes(selectedCategory);
  }

  const cat = (project.category || '').toLowerCase();
  const isAi = cat.includes('ai') || cat.includes('ml') || cat.includes('machine learning');
  const isFullStack = cat.includes('full-stack') || cat.includes('full stack') || cat.includes('web');
  const isCloud = cat.includes('cloud') || cat.includes('aws') || cat.includes('serverless');

  if (selectedCategory === 'AI / ML') return isAi;
  if (selectedCategory === 'Full-Stack') return isFullStack;
  if (selectedCategory === 'Cloud') return isCloud;
  return !isAi && !isFullStack && !isCloud;
}

export default function Projects() {
  const reducedMotion = useReducedMotionSafe();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(
    () => projectsData.filter((project) => matchesCategory(project, activeCategory)),
    [activeCategory]
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-header-row">
          <motion.div
            className="section-header projects-section-header"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <motion.span
              className="section-eyebrow projects-animated-eyebrow"
              initial={reducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <Sparkles size={13} aria-hidden="true" />
              <span>Explore All Projects</span>
            </motion.span>
            <h2 className="section-title">
              Things I&apos;ve <span className="accent">Built.</span>
            </h2>
            <p className="section-subtitle">
              A collection of ideas, experiments and applications I&apos;ve brought to life.
            </p>
          </motion.div>

          <motion.div
            className="projects-filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            {PROJECT_FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`projects-filter-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      className="projects-filter-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="projects-filter-label">{category}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div className="projects-grid" layout={!reducedMotion}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
