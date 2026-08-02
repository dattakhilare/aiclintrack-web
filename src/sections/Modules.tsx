import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ClipboardList, FolderOpen, FileSpreadsheet, Package } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const modules = [
  {
    icon: ClipboardList,
    title: 'CTMS',
    description:
      'Study setup, site activation, monitoring oversight and milestone tracking — with built-in RBQM and QMS.',
    status: 'Active platform',
    to: '/ctms',
  },
  {
    icon: FolderOpen,
    title: 'eTMF',
    description: 'Structured document organization, version history and QC workflow.',
    status: 'Active foundation',
    to: '/etmf',
  },
  {
    icon: FileSpreadsheet,
    title: 'EDC',
    description: 'eCRF design and subject data capture — an evolving capability in development.',
    status: 'Evolving',
    to: '/edc',
  },
  {
    icon: Package,
    title: 'IWRS',
    description: 'Randomization and trial supply tracking — an evolving capability in development.',
    status: 'Evolving',
    to: '/iwrs',
  },
];

export default function Modules() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Simple fade-in animation on scroll
      gsap.fromTo(
        headlineRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const cards = cardsRef.current?.querySelectorAll('.module-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="platform"
      className="relative w-full py-16 lg:py-24 bg-transparent overflow-hidden z-20"
    >
      {/* Left visual panel - hidden on mobile */}
      <div className="hidden lg:block absolute left-0 top-0 w-[40vw] h-full">
        <img
          src="/photos/clinical.jpg"
          alt="Clinical research team at work"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/40 to-navy" />
      </div>

      {/* Mobile visual */}
      <div className="lg:hidden w-full h-48 sm:h-56 mb-8 px-4 sm:px-6">
        <div className="relative h-full w-full rounded-xl overflow-hidden gradient-border">
          <img
            src="/photos/clinical.jpg"
            alt="Clinical research team at work"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </div>

      {/* Right content area */}
      <div className="relative lg:ml-[42vw] px-4 sm:px-6 lg:px-[3vw]">
        {/* Headline */}
        <div ref={headlineRef} className="mb-8 lg:mb-10 text-center lg:text-left gpu-accelerated">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
            One platform for clinical trial operations
          </h2>
          <p className="mt-3 text-sm lg:text-base text-slate-text max-w-full lg:max-w-[44vw]">
            CTMS and an eTMF foundation are available today. EDC and IWRS are evolving capabilities
            we are actively developing.
          </p>
        </div>

        {/* Cards grid */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 max-w-full lg:max-w-[44vw]">
          {modules.map((module, index) => (
            <Link
              key={index}
              to={module.to}
              className="module-card glass-card rounded-xl p-4 lg:p-5 relative overflow-hidden gpu-accelerated block transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-logo-blue"
            >
              {/* Logo blue accent line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-logo-blue" />

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-logo-blue/10 flex items-center justify-center flex-shrink-0">
                  <module.icon className="w-4 h-4 lg:w-5 lg:h-5 text-logo-blue" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base lg:text-lg font-bold text-white">{module.title}</h3>
                    <span className="text-[9px] lg:text-[10px] font-mono uppercase tracking-wider text-logo-light bg-logo-blue/10 px-1.5 py-0.5 rounded">
                      {module.status}
                    </span>
                  </div>
                  <p className="text-xs lg:text-sm text-slate-text leading-relaxed">
                    {module.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Contextual links */}
        <p className="mt-6 lg:mt-8 text-xs lg:text-sm text-slate-text text-center lg:text-left">
          Learn more about{' '}
          <Link to="/ctms" className="text-logo-light underline underline-offset-4 hover:text-white">
            AIClinTrack CTMS
          </Link>{' '}
          and{' '}
          <Link to="/etmf" className="text-logo-light underline underline-offset-4 hover:text-white">
            the eTMF foundation
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
