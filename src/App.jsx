import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from './animations/gsapSetup';
import FocusCursor from './components/common/FocusCursor';
import ScrollProgress from './components/common/ScrollProgress';
import CallSheetStrip from './components/common/CallSheetStrip';
import DarkroomViewer from './components/common/DarkroomViewer';
import Intro from './components/Intro/Intro';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import Manifesto from './components/Manifesto/Manifesto';
import EditorialGallery from './components/EditorialGallery/EditorialGallery';
import FeaturedStory from './components/FeaturedStory/FeaturedStory';
import Collection from './components/Collection/Collection';
import BehindLens from './components/BehindLens/BehindLens';
import Artist from './components/Artist/Artist';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

export default function App() {
  const lenisRef = useRef(null);
  const [heroBg, setHeroBg] = useState(null);
  const [viewerItem, setViewerItem] = useState(null);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1';
      if (forceIntro) return true;
      return !sessionStorage.getItem('lava_intro_seen');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (showIntro) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
      ScrollTrigger.refresh();
    }
  }, [showIntro]);

  useEffect(() => {
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <ScrollProgress />
      <FocusCursor />
      <DarkroomViewer item={viewerItem} onClose={() => setViewerItem(null)} />
      {showIntro && (
        <Intro
          onComplete={(capturedFrame) => {
            if (capturedFrame) setHeroBg(capturedFrame);
            setShowIntro(false);
          }}
        />
      )}
      <Navigation ready={!showIntro} />
      <main id="main-content">
        <Hero ready={!showIntro} overrideSrc={heroBg} />
        <CallSheetStrip />
        <Manifesto />
        <EditorialGallery onPreview={setViewerItem} />
        <FeaturedStory />
        <Collection onPreview={setViewerItem} />
        <BehindLens />
        <Artist />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
