import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Entrance animation on load
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      loadTl.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        0.2
      );

      const cards = cardsRef.current?.querySelectorAll('.ui-card');
      if (cards) {
        loadTl.fromTo(
          cards,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          0.4
        );
      }

      // Simple parallax on scroll (no pinning)
      // Note: no opacity here — entrance animation owns opacity.
      // immediateRender:false prevents GSAP from snapshotting the entrance
      // animation's initial opacity:0 as the scrub "from" state, which would
      // make the hero invisible on scroll-back-to-top.
      gsap.to(contentRef.current, {
        y: -50,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-transparent overflow-hidden z-10 gpu-accelerated"
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid" />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 25% 40%, rgba(59, 130, 246, 0.18) 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(139, 92, 246, 0.14) 0%, transparent 55%)',
        }}
      />

      {/* Right visual panel - bleeds to the edge, fades into the dark background */}
      <div ref={cardsRef} className="hidden lg:block absolute right-0 top-0 w-[45vw] h-full">
        <img
          src="/photos/hero-clinic.jpg"
          alt="Clinical research team reviewing study data on the AIClinTrack platform"
          className="ui-card w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-navy/40 to-navy" />
      </div>

      {/* Content container */}
      <div className="relative z-10 w-full min-h-screen flex flex-col items-stretch px-4 sm:px-6 lg:px-0 pt-28 pb-16 lg:py-28">
        {/* Mobile visual */}
        <div className="lg:hidden w-full h-48 sm:h-56 mb-8">
          <div className="relative h-full w-full rounded-xl overflow-hidden gradient-border">
            <img
              src="/photos/hero-clinic.jpg"
              alt="Clinical research team reviewing study data on the AIClinTrack platform"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
        {/* Left content */}
        <div ref={contentRef} className="w-full lg:max-w-[52%] lg:pl-[7vw] flex-1 flex flex-col justify-center text-center lg:text-left gpu-accelerated">
          {/* Label */}
          <div className="mb-4 lg:mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 mb-4 lg:mb-5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan animate-pulse-glow" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] text-slate-text">
                AIClinTrack — Clinical Trial Platform
              </span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.05] tracking-tight text-balance">
              Clinical Trial Management Software for{' '}
              <span className="gradient-text">Sponsors and CROs</span>
            </h1>
          </div>

          {/* Subheadline */}
          <div className="mb-6 lg:mb-8">
            <p className="text-sm sm:text-base lg:text-lg text-slate-text leading-relaxed max-w-full lg:max-w-[34vw] mx-auto lg:mx-0">
              AIClinTrack unifies CTMS and an eTMF foundation for sponsors, CROs and clinical
              operations teams. EDC and IWRS are evolving capabilities on our roadmap.
            </p>
            <p className="text-xs sm:text-sm lg:text-base text-slate-text/80 mt-2 lg:mt-3 max-w-full lg:max-w-[34vw] mx-auto lg:mx-0">
              Manage study setup, sites, monitoring and trial documents with compliance-ready
              controls and audit-ready activity history.
            </p>

            {/* Bullets */}
            <ul className="mt-4 lg:mt-6 space-y-2 lg:space-y-3 text-left inline-block lg:block">
              {[
                'CTMS for study setup, site management and monitoring oversight',
                'eTMF foundation with document version history and access control',
                'Multi-country workflows with audit-ready activity history',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 lg:gap-3 text-xs sm:text-sm text-slate-text">
                  <span className="w-1.5 h-1.5 rounded-full bg-logo-blue flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 lg:gap-4 justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="bg-aurora-gradient bg-[length:200%_auto] hover:bg-[position:100%_50%] text-white font-semibold px-5 sm:px-7 py-2.5 lg:py-3 rounded-xl transition-all duration-500 shadow-glow hover:shadow-glow-lg text-sm sm:text-base w-full sm:w-auto"
            >
              <Link to="/demo">
                Request a demo
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white font-medium px-4 sm:px-6 py-2.5 lg:py-3 rounded-lg transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
            >
              <Link to="/contact">Contact our team</Link>
            </Button>
          </div>

          {/* Text links (crawlable, in addition to buttons) */}
          <p className="mt-5 text-xs sm:text-sm text-slate-text">
            Explore{' '}
            <Link to="/ctms" className="text-logo-light underline underline-offset-4 hover:text-white">
              AIClinTrack CTMS
            </Link>{' '}
            or{' '}
            <Link to="/etmf" className="text-logo-light underline underline-offset-4 hover:text-white">
              the eTMF foundation
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
