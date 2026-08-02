import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Simple fade-in animation on scroll
      gsap.fromTo(
        contentRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 lg:py-24 bg-offwhite overflow-hidden z-[80]"
    >
      {/* Background image - subtle on all screens */}
      <div className="absolute inset-0 z-0">
        <img
          src="/section8_cta.jpg"
          alt="Team collaboration"
          className="w-full h-full object-cover opacity-5 lg:opacity-10"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-[7vw]">
        <div ref={contentRef} className="max-w-3xl mx-auto text-center gpu-accelerated">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-navy mb-4 lg:mb-6">
            Modernize Clinical Trial Operations
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-navy/70 mb-2 lg:mb-3">
            Built for sponsors, CROs and clinical operations teams evaluating clinical trial
            management software.
          </p>
          <p className="text-xs lg:text-sm text-navy/50 font-mono mb-6 lg:mb-8">
            A confidential demo is available upon request.
          </p>

          <Button
            asChild
            size="lg"
            className="bg-logo-blue hover:bg-logo-light text-white font-semibold px-6 sm:px-8 py-3 lg:py-4 rounded-lg transition-all duration-300 hover:shadow-glow text-sm sm:text-base"
          >
            <Link to="/demo">
              Request a demo
              <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
