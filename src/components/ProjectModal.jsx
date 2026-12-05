import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, FolderCode, Lock, X } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function ProjectModal({ project, onClose }) {
  const reducedMotion = useReducedMotionSafe();
  const [failedProjectId, setFailedProjectId] = useState(null);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, project]);

  const showFallback = !project?.image || failedProjectId === project?.id;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.24 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="modal-panel glow-border-animated"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 28, scale: 0.93, rotateX: 6, transformPerspective: 1100 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.95, rotateX: 4 }
            }
            transition={{ duration: reducedMotion ? 0.05 : 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-topbar">
              <div className="modal-meta-group">
                <span className="project-card-num is-inline">{project.number}</span>
                <span className="project-category">{project.category}</span>
                <span className="project-year">{project.year}</span>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <motion.h3
              id="project-modal-title"
              className="modal-project-title"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.05 }}
            >
              {project.title}
            </motion.h3>

            <motion.div
              className="modal-image-wrap"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.34, delay: 0.08 }}
            >
              {!showFallback ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="modal-image"
                  onError={() => setFailedProjectId(project.id)}
                />
              ) : (
                <div className="project-image-fallback is-large">
                  <FolderCode size={42} aria-hidden="true" />
                  <span>{project.title}</span>
                </div>
              )}
            </motion.div>

            <motion.div
              className="modal-content-stack"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.12 }}
            >
              <div className="modal-info-box is-full">
                <h4>Project Overview</h4>
                <p>{project.fullDescription}</p>
              </div>

              <div className="modal-sections">
                <div className="modal-info-box">
                  <h4>Problem Statement</h4>
                  <p>{project.problem}</p>
                </div>
                <div className="modal-info-box">
                  <h4>Solution &amp; Implementation</h4>
                  <p>{project.solution}</p>
                </div>
              </div>

              {project.features && project.features.length > 0 && (
                <div className="modal-info-box is-full">
                  <h4>Key Features</h4>
                  <ul className="modal-features-list">
                    {project.features.map((feature) => (
                      <li key={feature} className="modal-feature-item">
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies && project.technologies.length > 0 && (
                <div className="modal-tech-block">
                  <h4 className="edu-subblock-title">Technologies Used</h4>
                  <div className="project-tags">
                    {project.technologies.map((tech, idx) => (
                      <motion.span
                        key={tech}
                        className="project-tag"
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: 0.15 + idx * 0.04 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              )}

              <div className="project-actions modal-actions">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <GitHubIcon size={16} />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <span className="btn btn-disabled" aria-disabled="true">
                    <Lock size={14} aria-hidden="true" />
                    <span>GitHub Repository Not Linked</span>
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="btn btn-disabled" aria-disabled="true">
                    <ExternalLink size={14} aria-hidden="true" />
                    <span>Live Demo Unavailable</span>
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
