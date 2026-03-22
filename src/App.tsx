import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import Hero from '@/sections/Hero';
import Modules from '@/sections/Modules';
import AILayer from '@/sections/AILayer';
import Compliance from '@/sections/Compliance';
import GlobalExecution from '@/sections/GlobalExecution';
import Infrastructure from '@/sections/Infrastructure';
import PreviewStrip from '@/sections/PreviewStrip';
import FinalCTA from '@/sections/FinalCTA';
import Footer from '@/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Configure GSAP defaults for better performance
    gsap.defaults({
      ease: 'power2.out',
      duration: 0.5,
    });

    // Configure ScrollTrigger defaults
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
    });

    // Refresh ScrollTrigger after all components mount
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
      // Only kill ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative bg-navy min-h-screen overflow-x-hidden">
      <Navigation />

      <main className="relative">
        <Hero />
        <Modules />
        <AILayer />
        <Compliance />
        <GlobalExecution />
        <Infrastructure />
        <PreviewStrip />
        <FinalCTA />
        <Footer />
      </main>
    </div>
  );
}

export default App;
