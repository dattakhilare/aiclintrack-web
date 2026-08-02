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

      if (cards) {
        gsap.to(cards, {
          y: -80,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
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

      {/* Content container */}
      <div className="relative z-10 w-full min-h-screen flex flex-col lg:flex-row items-center px-4 sm:px-6 lg:px-0 pt-28 pb-16 lg:py-28">
        {/* Left content */}
        <div ref={contentRef} className="w-full lg:max-w-[50%] lg:pl-[7vw] text-center lg:text-left gpu-accelerated">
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

        {/* Right UI cards cluster */}
        <div
          ref={cardsRef}
          className="relative lg:absolute lg:right-[4vw] xl:right-[6vw] lg:top-[18vh] w-full lg:w-[40vw] mt-10 lg:mt-0 h-auto lg:h-[64vh] flex flex-col lg:block items-center gap-4 lg:gap-0"
        >
          {/* Ambient glow behind the card cluster */}
          <div
            className="hidden lg:block absolute -inset-10 -z-10 rounded-full blur-3xl opacity-60"
            style={{
              background:
                'radial-gradient(circle at 60% 40%, rgba(34,211,238,0.25), transparent 60%), radial-gradient(circle at 30% 70%, rgba(139,92,246,0.22), transparent 60%)',
            }}
            aria-hidden="true"
          />
          {/* Card 1 - Top */}
          <div className="ui-card w-[90%] sm:w-[80%] lg:w-[85%] lg:absolute lg:top-0 lg:right-0 glass-card rounded-xl lg:rounded-2xl overflow-hidden logo-border-left gpu-accelerated">
            <div className="bg-white/5 px-3 lg:px-4 py-1.5 lg:py-2 border-b border-white/10">
              <span className="text-[10px] lg:text-xs font-mono uppercase tracking-wider text-slate-text">
                Patient Enrollment
              </span>
            </div>
            <img
              src="/photos/hero-enrollment.jpg"
              alt="Clinical team reviewing patient enrollment data"
              className="w-full h-40 lg:h-48 object-cover"
              loading="eager"
            />
          </div>

          {/* Card 2 - Middle */}
          <div className="ui-card w-[85%] sm:w-[75%] lg:w-[80%] lg:absolute lg:top-[28%] lg:right-[8%] glass-card rounded-xl lg:rounded-2xl overflow-hidden logo-border-left gpu-accelerated">
            <div className="bg-white/5 px-3 lg:px-4 py-1.5 lg:py-2 border-b border-white/10">
              <span className="text-[10px] lg:text-xs font-mono uppercase tracking-wider text-slate-text">
                Site Monitoring
              </span>
            </div>
            <img
              src="/photos/hero-monitoring.jpg"
              alt="Monitor reviewing clinical site performance"
              className="w-full h-40 lg:h-48 object-cover"
              loading="lazy"
            />
          </div>

          {/* Card 3 - Bottom */}
          <div className="ui-card w-[80%] sm:w-[70%] lg:w-[75%] lg:absolute lg:top-[56%] lg:right-[4%] glass-card rounded-xl lg:rounded-2xl overflow-hidden logo-border-left gpu-accelerated">
            <div className="bg-white/5 px-3 lg:px-4 py-1.5 lg:py-2 border-b border-white/10">
              <span className="text-[10px] lg:text-xs font-mono uppercase tracking-wider text-slate-text">
                eTMF Document Viewer
              </span>
            </div>
            <img
              src="/photos/hero-documents.jpg"
              alt="Reviewing trial master file documents"
              className="w-full h-40 lg:h-48 object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
