import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderCode } from 'lucide-react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function ProjectCard({ project, index, onSelect }) {
  const reducedMotion = useReducedMotionSafe();
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const visibleTags = (project.technologies || []).slice(0, 4);

  const handleMouseMove = (e) => {
    if (reducedMotion || window.innerWidth < 1024 || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      layout={!reducedMotion}
      className={`project-gallery-card glow-border-animated ${
        project.isPlaceholder ? 'is-placeholder' : ''
      }`}
      initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.36, delay: Math.min(index * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View project ${project.number}: ${project.title}`}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="project-card-thumb-wrap">
        <span className="project-card-num">{project.number}</span>
        {project.image && !imgFailed ? (
          <img
            src={project.image}
            alt={project.title}
            className="project-card-thumb"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="project-image-fallback">
            <FolderCode size={28} aria-hidden="true" />
            <span>{project.title}</span>
          </div>
        )}
        <div className="project-card-thumb-overlay" aria-hidden="true" />
      </div>

      <div className="project-card-body">
        <span className="project-card-category">{project.category}</span>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.shortDescription}</p>

        {visibleTags.length > 0 && (
          <div className="project-card-tags">
            {visibleTags.map((tech) => (
              <span key={tech} className="project-card-tag">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="project-card-footer">
          <span className="project-card-cta">
            <span>View Project</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
