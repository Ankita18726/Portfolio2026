import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { profileData } from '../data/profile';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const reducedMotion = useReducedMotionSafe();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-credit">Designed &amp; Built by Ankita Gadre.</p>
          <p className="footer-copy">
            &copy;{' '}
            <motion.span
              style={{ display: 'inline-block', color: 'var(--accent-lavender)' }}
              animate={reducedMotion ? undefined : { opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {CURRENT_YEAR}
            </motion.span>{' '}
            ANKITA.DEV • All rights reserved.
          </p>
        </div>

        <div className="footer-links">
          <a
            href={profileData.contact.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
            aria-label="Ankita Gadre GitHub"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={profileData.contact.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
            aria-label="Ankita Gadre LinkedIn"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={`mailto:${profileData.contact.email}`}
            className="footer-icon-link"
            aria-label="Email Ankita Gadre"
          >
            <Mail size={18} />
          </a>

          <button type="button" className="back-to-top" onClick={scrollToTop}>
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
