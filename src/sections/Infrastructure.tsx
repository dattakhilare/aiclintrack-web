import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Server, Lock, Database, Archive, ShieldCheck, FileBadge } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const infrastructureItems = [
  { icon: Server, title: 'Hosted on AWS Singapore' },
  { icon: Lock, title: 'Encrypted storage & transit' },
  { icon: Database, title: 'Tenant-level data isolation' },
  { icon: Archive, title: 'Daily automated backups' },
  { icon: ShieldCheck, title: 'Disaster recovery ready' },
  { icon: FileBadge, title: 'SOC 2 & ISO 27001 roadmap' },
];

export default function Infrastructure() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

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

      const items = listRef.current?.querySelectorAll('.infra-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      gsap.fromTo(
        badgeRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: badgeRef.current,
            start: 'top 90%',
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
      id="security"
      className="relative w-full py-16 lg:py-24 bg-transparent overflow-hidden z-[60]"
    >
      {/* Left visual panel - hidden on mobile */}
      <div className="hidden lg:block absolute left-0 top-0 w-[40vw] h-full">
        <img
          src="/photos/security.jpg"
          alt="Secure data center server"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/40 to-navy" />
      </div>

      {/* Mobile visual */}
      <div className="lg:hidden w-full h-48 sm:h-56 mb-8 px-4 sm:px-6">
        <div className="relative h-full w-full rounded-xl overflow-hidden gradient-border">
          <img
            src="/photos/security.jpg"
            alt="Secure data center server"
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
            Secure & Scalable Infrastructure
          </h2>
        </div>

        {/* Infrastructure list */}
        <div ref={listRef} className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-3 max-w-full lg:max-w-[40vw]">
          {infrastructureItems.map((item, index) => (
            <div
              key={index}
              className="infra-item flex items-center gap-2 lg:gap-3 p-2.5 lg:p-3 glass-card rounded-lg gpu-accelerated"
            >
              <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-logo-blue/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-logo-blue" />
              </div>
              <span className="text-xs lg:text-sm text-white font-medium">{item.title}</span>
            </div>
          ))}
        </div>

        {/* Standards badge */}
        <div
          ref={badgeRef}
          className="mt-6 lg:mt-8 inline-flex items-center gap-2 px-3 lg:px-4 py-2 lg:py-3 glass-card rounded-lg max-w-fit mx-auto lg:mx-0 gpu-accelerated"
        >
          <div className="w-2 h-2 rounded-full bg-logo-blue" />
          <span className="text-[10px] lg:text-xs text-slate-text font-mono">
            Independent audit documentation available under NDA.
          </span>
        </div>
      </div>
    </section>
  );
}
