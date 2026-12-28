import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { MagneticCursor } from './components/MagneticCursor';
import { ScrollFlythrough } from './components/ScrollFlythrough';
import { ManifestoSection } from './components/ManifestoSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ResidencesSection } from './components/ResidencesSection';
import { PenthouseMaterials } from './components/PenthouseMaterials';
import { LocationSection } from './components/LocationSection';
import { BookingFooter } from './components/BookingFooter';

const SECTION_IDS = ['project', 'manifesto', 'architecture', 'residences', 'location', 'book'];

export default function App() {
  const [activeSection, setActiveSection] = useState('project');
  const [preferredResidence, setPreferredResidence] = useState('');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lenis: Lenis | null = null;

    try {
      lenis = new Lenis({
        duration: 1.35,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    } catch {
      lenisRef.current = null;
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (lenis) {
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const markerY = window.innerHeight * 0.28;
      let current = 'project';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= markerY && rect.bottom > markerY) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const scrollToOffset = useCallback((top: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(top, { duration: 1.25 });
    } else {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const scrollToSelector = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { duration: 1.35 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToBooking = useCallback(() => {
    scrollToSelector('#book');
  }, [scrollToSelector]);

  const scrollToTop = useCallback(() => {
    scrollToOffset(0);
  }, [scrollToOffset]);

  const handleSelectResidenceForViewing = useCallback(
    (residenceName: string) => {
      setPreferredResidence(residenceName);
      scrollToSelector('#book');
    },
    [scrollToSelector]
  );

  return (
    <div className="min-h-screen w-full bg-[#0B0B0A] text-[#F5F2EB]">
      <MagneticCursor />
      <Navbar activeSection={activeSection} onNavigate={scrollToSelector} />
      <main>
        <ScrollFlythrough onBookViewing={scrollToBooking} onScrollToOffset={scrollToOffset} />
        <ManifestoSection />
        <ArchitectureSection />
        <ResidencesSection onSelectResidenceForViewing={handleSelectResidenceForViewing} />
        <PenthouseMaterials />
        <LocationSection />
      </main>
      <BookingFooter preferredResidence={preferredResidence} onScrollToTop={scrollToTop} />
    </div>
  );
}
