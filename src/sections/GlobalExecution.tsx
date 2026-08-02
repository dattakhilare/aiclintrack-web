import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, MapPin, Building2, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const globalFeatures = [
  {
    icon: Globe,
    title: 'Country-specific regulatory tracking',
  },
  {
    icon: MapPin,
    title: 'Site-level activation control',
  },
  {
    icon: Building2,
    title: 'Central sponsor oversight',
  },
  {
    icon: BarChart3,
    title: 'Real-time portfolio dashboards',
  },
];

export default function GlobalExecution() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const uiCardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Simple fade-in animations on scroll
      gsap.fromTo(
        contentRef.current,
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

      const items = listRef.current?.querySelectorAll('.global-feature');
      if (items) {
        gsap.fromTo(
          items,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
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
        uiCardRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: uiCardRef.current,
            start: 'top 85%',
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
      className="relative w-full py-16 lg:py-24 bg-transparent overflow-hidden z-50"
    >
      {/* World map background - simplified */}
      <div className="absolute inset-0 opacity-15">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 60"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M20 15 Q25 12 30 15 Q35 18 32 25 Q28 30 22 28 Q18 25 20 15 M35 18 Q40 15 45 18 Q50 22 48 28 Q44 32 38 30 Q34 26 35 18 M50 20 Q55 16 60 20 Q65 25 62 32 Q58 36 52 34 Q48 30 50 20 M65 18 Q70 14 75 18 Q80 23 78 30 Q74 35 68 33 Q64 28 65 18"
            fill="none"
            stroke="#0d72b3"
            strokeWidth="0.3"
            opacity="0.3"
          />
          {/* Glowing nodes */}
          <circle cx="25" cy="20" r="0.8" fill="#0d72b3" opacity="0.5" />
          <circle cx="40" cy="25" r="0.8" fill="#0d72b3" opacity="0.5" />
          <circle cx="55" cy="28" r="0.8" fill="#0d72b3" opacity="0.5" />
          <circle cx="70" cy="24" r="0.8" fill="#0d72b3" opacity="0.5" />
        </svg>
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-[7vw]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12">
          {/* Left content */}
          <div className="flex-1">
            {/* Headline */}
            <div ref={contentRef} className="text-center lg:text-left mb-8 gpu-accelerated">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
                Built for Multi-Country Studies
              </h2>
            </div>

            {/* Global features list */}
            <div ref={listRef} className="space-y-3 lg:space-y-4 max-w-full lg:max-w-[36vw]">
              {globalFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="global-feature flex items-center gap-3 lg:gap-4 p-3 lg:p-4 glass-card rounded-xl gpu-accelerated"
                >
                  <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-logo-blue/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-4 h-4 lg:w-5 lg:h-5 text-logo-blue" />
                  </div>
                  <span className="text-white font-medium text-sm lg:text-base text-left">{feature.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Visuals */}
          <div className="flex-1 mt-10 lg:mt-0">
            {/* Global collaboration */}
            <div className="mb-6 h-48 lg:h-64 rounded-xl overflow-hidden gradient-border">
              <img
                src="/photos/global.jpg"
                alt="Global clinical operations monitored across regions"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* UI Card */}
            <div
              ref={uiCardRef}
              className="glass-card rounded-xl lg:rounded-2xl overflow-hidden logo-border-left gpu-accelerated"
            >
              <div className="bg-white/5 px-3 lg:px-4 py-2 border-b border-white/10">
                <span className="text-[10px] lg:text-xs font-mono uppercase tracking-wider text-slate-text">
                  Regulatory Dashboard
                </span>
              </div>
              <img
                src="/photos/regulatory.jpg"
                alt="Regulatory reporting dashboard"
                className="w-full h-44 lg:h-52 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
