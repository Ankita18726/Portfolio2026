import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Info,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { profileData } from '../data/profile';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import MagneticButton from './MagneticButton';
import SceneCanvas from './3d/SceneCanvas';

const EnergyPortal = lazy(() => import('./3d/EnergyPortal'));

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const reducedMotion = useReducedMotionSafe();
  const { contact, resumeUrl } = profileData;

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusNotice, setStatusNotice] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusNotice(null);
      return;
    }

    // If a real backend/Formspree/EmailJS endpoint is configured in profile.js, submit to it.
    if (contact.formEndpoint) {
      try {
        setSubmitting(true);
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        setForm(INITIAL_FORM);
        setStatusNotice({
          type: 'success',
          text: 'Your message was sent through the configured email service. Thank you for reaching out!',
        });
      } catch {
        setStatusNotice({
          type: 'error',
          text: `Could not reach the configured email service. Please email ${contact.email} directly.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest mailto fallback when no backend/email service is configured yet
    const mailtoSubject = encodeURIComponent(form.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Hi Ankita,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    );
    window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setStatusNotice({
      type: 'info',
      text: `No backend email service is connected yet—opened your default email app addressed to ${contact.email} with your message pre-filled.`,
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusNotice({
        type: 'info',
        text: `Copy unavailable in this browser context. Direct email: ${contact.email}`,
      });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">Connect</span>
          <h2 className="section-title">
            Have an Idea? <span className="accent">Let&apos;s Build It.</span>
          </h2>
          <p className="section-subtitle">
            Whether it&apos;s an exciting project, a collaboration or an opportunity to create
            something meaningful, I&apos;d love to connect.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="glass-panel glow-border-animated contact-info-card"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="contact-portal-stage" aria-label="Interactive 3D energy portal">
              <SceneCanvas
                camera={{ position: [0, 0, 4.4], fov: 42 }}
                disableOnMobile
                fallbackLabel="3D energy portal"
              >
                <Suspense fallback={null}>
                  <EnergyPortal variant="portal" />
                </Suspense>
              </SceneCanvas>
              <span className="contact-portal-label">PORTAL.SIGNAL // OPEN TO COLLABORATE</span>
            </div>

            <div className="contact-channels">
              <a href={`mailto:${contact.email}`} className="contact-channel-item">
                <div className="contact-channel-left">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <div className="contact-channel-label">EMAIL</div>
                    <div className="contact-channel-val">{contact.email}</div>
                  </div>
                </div>
                <ExternalLink size={15} color="var(--text-muted)" aria-hidden="true" />
              </a>

              <a href="tel:+918433626804" className="contact-channel-item">
                <div className="contact-channel-left">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <div className="contact-channel-label">PHONE</div>
                    <div className="contact-channel-val">{contact.phone}</div>
                  </div>
                </div>
                <ExternalLink size={15} color="var(--text-muted)" aria-hidden="true" />
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-item"
              >
                <div className="contact-channel-left">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <LinkedInIcon size={18} />
                  </span>
                  <div>
                    <div className="contact-channel-label">LINKEDIN</div>
                    <div className="contact-channel-val">{contact.linkedinHandle}</div>
                  </div>
                </div>
                <ExternalLink size={15} color="var(--text-muted)" aria-hidden="true" />
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-item"
              >
                <div className="contact-channel-left">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <GitHubIcon size={18} />
                  </span>
                  <div>
                    <div className="contact-channel-label">GITHUB</div>
                    <div className="contact-channel-val">{contact.githubHandle}</div>
                  </div>
                </div>
                <ExternalLink size={15} color="var(--text-muted)" aria-hidden="true" />
              </a>
            </div>

            <div className="contact-quick-actions">
              <MagneticButton
                as="a"
                href={resumeUrl}
                download="Ankita_Gadre_Resume.pdf"
                className="btn btn-primary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </MagneticButton>

              <button type="button" className="btn btn-secondary" onClick={copyEmail}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            className="glass-panel glow-border-animated contact-form-card"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange('name')}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange('email')}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  placeholder="Project collaboration, internship, or inquiry"
                  value={form.subject}
                  onChange={handleChange('subject')}
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  placeholder="Share a quick overview of what you'd like to build or discuss..."
                  value={form.message}
                  onChange={handleChange('message')}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              {statusNotice && (
                <div className={`form-notice is-${statusNotice.type}`} role="status">
                  {statusNotice.type === 'error' ? (
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : statusNotice.type === 'success' ? (
                    <Check size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{statusNotice.text}</span>
                </div>
              )}

              <div>
                <MagneticButton
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  <Send size={15} aria-hidden="true" />
                  <span>
                    {submitting
                      ? 'Sending...'
                      : contact.formEndpoint
                      ? 'Send Message'
                      : 'Compose via Email App'}
                  </span>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
