import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail, MapPin, Sparkles, Terminal as TerminalIcon } from 'lucide-react';
import { profileData } from '../data/profile';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import MagneticButton from './MagneticButton';
import Terminal from './Terminal';
import { WebGLFallback } from './3d/SceneCanvas';

gsap.registerPlugin(ScrollTrigger);

const Hero3D = lazy(() => import('./3d/Hero3D'));

export default function Hero() {
  const reducedMotion = useReducedMotionSafe();
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const heroScrollProgressRef = useRef(0);
  const stageRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(reducedMotion ? profileData.roles[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Hero -> About ScrollTrigger 3D transition
  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          heroScrollProgressRef.current = self.progress;
          if (stageRef.current) {
            const fade = Math.max(0.25, 1 - self.progress * 0.72);
            stageRef.current.style.opacity = String(fade);
          }
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Typing role cycler
  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = profileData.roles[roleIndex];
    let timer;

    if (!isDeleting && typedText.length < currentRole.length) {
      timer = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 62);
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timer = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && typedText.length > 0) {
      timer = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 34);
    } else {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % profileData.roles.length);
      }, 120);
    }

    return () => window.clearTimeout(timer);
  }, [isDeleting, reducedMotion, roleIndex, typedText]);

  // Subtle floating particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    const isSmall = window.innerWidth < 768;
    const count = isSmall ? 18 : 42;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.7,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.45 + 0.2,
      blue: Math.random() > 0.7,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.blue
          ? `rgba(96, 165, 250, ${p.alpha})`
          : `rgba(199, 125, 255, ${p.alpha})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [reducedMotion]);

  const handleMouseMove = (e) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    setParallax({ x, y });
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={heroRef} className="hero" onMouseMove={handleMouseMove}>
      <div className="hero-bg-grid" aria-hidden="true" />
      <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-dot-matrix top-left" aria-hidden="true" />
      <div className="hero-dot-matrix bottom-right" aria-hidden="true" />

      <div className="container hero-container">
        <motion.div
          className="hero-left"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-status-pill">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>INSIDE ANKITA&apos;S DIGITAL UNIVERSE</span>
          </div>

          <h1 className="hero-title">
            Hey, I&apos;m <span className="hero-title-name">Ankita.</span>
          </h1>

          <div className="hero-typing-row" aria-live="polite">
            <span className="hero-typing-prefix">&gt;_</span>
            <span>{reducedMotion ? profileData.roles[0] : typedText}</span>
            <span className="cursor-blink" aria-hidden="true" />
          </div>

          <p className="hero-intro">{profileData.heroIntro}</p>

          <div className="hero-tags" aria-label="Primary domains">
            <span className="hero-bracket-tag">
              <span>[</span> FULL_STACK <span>]</span>
            </span>
            <span className="hero-bracket-tag">
              <span>[</span> AI / ML <span>]</span>
            </span>
            <span className="hero-bracket-tag">
              <span>[</span> CLOUD_AWS <span>]</span>
            </span>
            <span className="hero-bracket-tag">
              <span>[</span> QA &amp; TESTING <span>]</span>
            </span>
          </div>

          <div className="hero-cta-group">
            <MagneticButton
              type="button"
              className="btn btn-primary"
              onClick={() => scrollTo('projects')}
            >
              <span>[ EXPLORE MY WORK ]</span>
              <ArrowRight size={16} aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollTo('contact')}
            >
              <Mail size={16} aria-hidden="true" />
              <span>[ LET&apos;S CONNECT ]</span>
            </MagneticButton>
          </div>

          <div className="hero-meta-bar">
            <span className="hero-meta-item">
              <MapPin size={14} aria-hidden="true" />
              DBIT Mumbai • B.E. Computer Engineering
            </span>
            <span className="hero-meta-item">
              <Sparkles size={14} aria-hidden="true" />
              CGPA: 9.67 • 150+ LeetCode
            </span>
          </div>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            ref={stageRef}
            className="hero-universe-stage glow-border-animated animate-float-slow"
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: 'transform 0.25s ease-out',
            }}
          >
            <div className="hero-visual-header">
              <div className="hero-avatar-chip">
                <div className="hero-avatar-orb">
                  <img
                    src={profileData.avatar}
                    alt="Abstract futuristic developer illustration for Ankita Gadre"
                  />
                </div>
                <div className="hero-avatar-meta">
                  <span className="hero-avatar-name">Ankita Milind Gadre</span>
                  <span className="hero-avatar-sub">ankita.dev // system_node</span>
                </div>
              </div>
              <span className="hero-node-badge">
                <TerminalIcon size={12} style={{ display: 'inline', marginRight: 5 }} />
                LIVE SHELL
              </span>
            </div>

            <Suspense
              fallback={
                <div className="hero-3d-stage">
                  <WebGLFallback label="Loading 3D metallic core" />
                </div>
              }
            >
              <Hero3D scrollProgressRef={heroScrollProgressRef} />
            </Suspense>

            <Terminal />
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="hero-scroll-indicator"
        onClick={(e) => {
          e.preventDefault();
          scrollTo('about');
        }}
        aria-label="Scroll to About section"
      >
        <div className="scroll-mouse" aria-hidden="true">
          <div className="scroll-wheel" />
        </div>
        <span>SCROLL</span>
      </a>
    </section>
  );
}
