import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Shield, FileCheck, Lock, Users, History, FileSignature } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const complianceItems = [
  { icon: Shield, title: 'ICH-GCP aligned workflows' },
  { icon: Lock, title: '21 CFR Part 11 readiness-aligned' },
  { icon: FileCheck, title: 'ALCOA+ data integrity principles' },
  { icon: History, title: 'Audit-ready activity history' },
  { icon: Users, title: 'Role-based governance' },
  { icon: FileSignature, title: 'Document versioning' },
];

export default function Compliance() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Simple fade-in animations on scroll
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

      const tiles = gridRef.current?.querySelectorAll('.compliance-tile');
      if (tiles) {
        gsap.fromTo(
          tiles,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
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
      id="compliance"
      className="relative w-full py-16 lg:py-24 bg-transparent overflow-hidden z-40"
    >
      {/* Left visual panel - hidden on mobile */}
      <div className="hidden lg:block absolute left-0 top-0 w-[40vw] h-full">
        <img
          src="/photos/compliance.jpg"
          alt="Signing compliance documentation"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/40 to-navy" />
      </div>

      {/* Mobile visual */}
      <div className="lg:hidden w-full h-48 sm:h-56 mb-8 px-4 sm:px-6">
        <div className="relative h-full w-full rounded-xl overflow-hidden gradient-border">
          <img
            src="/photos/compliance.jpg"
            alt="Signing compliance documentation"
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
            Compliance-Ready Architecture
          </h2>
        </div>

        {/* Compliance grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 max-w-full lg:max-w-[44vw]"
        >
          {complianceItems.map((item, index) => (
            <div
              key={index}
              className="compliance-tile glass-card rounded-xl p-3 lg:p-4 relative overflow-hidden gpu-accelerated"
            >
              {/* Logo blue accent line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-logo-blue" />

              <div className="flex flex-col items-start gap-2 lg:gap-3">
                <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-logo-blue/10 flex items-center justify-center">
                  <item.icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-logo-blue" />
                </div>
                <p className="text-xs lg:text-sm text-white font-medium leading-tight">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional compliance note */}
        <div className="mt-4 lg:mt-6 flex items-center gap-2 text-slate-text/70 justify-center lg:justify-start">
          <Check className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-logo-blue" />
          <span className="text-xs lg:text-sm">Multi-tenant data isolation</span>
        </div>
      </div>
    </section>
  );
}
