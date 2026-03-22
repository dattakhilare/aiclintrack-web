import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ClipboardList, FolderOpen, FileSpreadsheet, Package } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const modules = [
  {
    icon: ClipboardList,
    title: 'CTMS',
    description: 'Study setup, site activation, monitoring oversight, milestone tracking.',
  },
  {
    icon: FolderOpen,
    title: 'eTMF',
    description: 'Structured document management, version control, inspection readiness.',
  },
  {
    icon: FileSpreadsheet,
    title: 'EDC',
    description: 'eCRF builder, subject data capture, validation workflows.',
  },
  {
    icon: Package,
    title: 'IWRS',
    description: 'Randomization management, drug allocation tracking.',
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
      className="relative w-full py-16 lg:py-24 bg-navy overflow-hidden z-20"
    >
      {/* Left image panel - hidden on mobile */}
      <div className="hidden lg:block absolute left-0 top-0 w-[40vw] h-full opacity-60">
        <img
          src="/section2_clinical.jpg"
          alt="Clinical professional"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy" />
      </div>

      {/* Mobile image */}
      <div className="lg:hidden w-full h-48 sm:h-56 mb-8 px-4 sm:px-6">
        <img
          src="/section2_clinical.jpg"
          alt="Clinical professional"
          className="w-full h-full object-cover rounded-xl"
          loading="lazy"
        />
      </div>

      {/* Right content area */}
      <div className="relative lg:ml-[42vw] px-4 sm:px-6 lg:px-[3vw]">
        {/* Headline */}
        <div ref={headlineRef} className="mb-8 lg:mb-10 text-center lg:text-left gpu-accelerated">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
            Fully Integrated Clinical Ecosystem
          </h2>
        </div>

        {/* Cards grid */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 max-w-full lg:max-w-[44vw]">
          {modules.map((module, index) => (
            <div
              key={index}
              className="module-card glass-card rounded-xl p-4 lg:p-5 relative overflow-hidden gpu-accelerated"
            >
              {/* Logo blue accent line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-logo-blue" />

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-logo-blue/10 flex items-center justify-center flex-shrink-0">
                  <module.icon className="w-4 h-4 lg:w-5 lg:h-5 text-logo-blue" />
                </div>
                <div>
                  <h3 className="text-base lg:text-lg font-bold text-white mb-1">
                    {module.title}
                  </h3>
                  <p className="text-xs lg:text-sm text-slate-text leading-relaxed">
                    {module.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Microcopy */}
        <p className="mt-6 lg:mt-8 text-xs lg:text-sm text-slate-text/70 font-mono text-center lg:text-left">
          Built as one platform — not stitched together tools.
        </p>
      </div>
    </section>
  );
}
