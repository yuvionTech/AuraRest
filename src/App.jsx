import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import VisitUsSection from './components/VisitUsSection';
import SignatureDishesSection from './components/SignatureDishesSection';
import MenuPreviewSection from './components/MenuPreviewSection';
import ExperienceSection from './components/ExperienceSection';
import TestimonialsSection from './components/TestimonialsSection';
import ReservationSection from './components/ReservationSection';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-luxBlack min-h-screen text-luxWhite font-sans">
      <Navbar />
      <HeroSection />
      <VisitUsSection />
      <SignatureDishesSection />
      <MenuPreviewSection />
      <ExperienceSection />
      <TestimonialsSection />
      <ReservationSection />
      <Footer />
    </div>
  );
}

export default App;
