import { lazy, Suspense, useState } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SectionTransition from './components/animations/SectionTransition';

const ScrollScene = lazy(() => import('./components/3d/ScrollScene'));

export default function App() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      <CustomCursor />
      {!booted && <Preloader onComplete={() => setBooted(true)} />}

      <Navbar />
      <main>
        <Hero />

        <div className="cosmos-divider" aria-hidden="true" />

        <SectionTransition>
          <About />
        </SectionTransition>

        <Suspense fallback={<div className="scroll-scene-bridge" aria-hidden="true" />}>
          <ScrollScene variant="wireframe-globe" label="3D wireframe network globe" />
        </Suspense>

        <SectionTransition>
          <Experience />
        </SectionTransition>

        <Suspense fallback={<div className="scroll-scene-bridge" aria-hidden="true" />}>
          <ScrollScene variant="metallic-rings" label="3D metallic rings transition" />
        </Suspense>

        <SectionTransition>
          <Projects />
        </SectionTransition>

        <div className="cosmos-divider" aria-hidden="true" />

        <SectionTransition>
          <Skills />
        </SectionTransition>

        <Suspense fallback={<div className="scroll-scene-bridge is-compact" aria-hidden="true" />}>
          <ScrollScene variant="energy-rings" compact label="3D energy rings transition" />
        </Suspense>

        <SectionTransition>
          <Achievements />
        </SectionTransition>

        <div className="cosmos-divider" aria-hidden="true" />

        <SectionTransition>
          <Contact />
        </SectionTransition>
      </main>
      <Footer />
    </>
  );
}
