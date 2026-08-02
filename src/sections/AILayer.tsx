import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, Clock, TrendingDown, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const aiFeatures = [
  {
    icon: AlertTriangle,
    title: 'Site risk signals',
    description: 'to support monitoring oversight (on our roadmap)',
  },
  {
    icon: Clock,
    title: 'Approval expiry reminders',
    description: 'to support timely follow-up (on our roadmap)',
  },
  {
    icon: TrendingDown,
    title: 'Monitoring prioritization',
    description: 'to support risk-based oversight (planned)',
  },
  {
    icon: Activity,
    title: 'Operational trend views',
    description: 'to support human review (planned)',
  },
];

export default function AILayer() {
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

      const items = listRef.current?.querySelectorAll('.ai-feature');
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
      className="relative w-full py-16 lg:py-24 bg-transparent overflow-hidden z-30"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[...Array(3)].map((_, i) => (
            <line
              key={i}
              x1={20 + i * 25}
              y1="20"
              x2={30 + i * 22}
              y2="80"
              stroke="#0d72b3"
              strokeWidth="0.1"
              opacity="0.3"
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-[7vw]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12">
          {/* Left content */}
          <div className="flex-1">
            {/* Headline */}
            <div ref={contentRef} className="text-center lg:text-left mb-8 gpu-accelerated">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
                Operational Intelligence on Our Roadmap
              </h2>
            </div>

            {/* AI features list */}
            <div ref={listRef} className="space-y-3 lg:space-y-4 max-w-full lg:max-w-[36vw]">
              {aiFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="ai-feature flex items-center gap-3 lg:gap-4 p-3 lg:p-4 glass-card rounded-xl gpu-accelerated"
                >
                  <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-logo-blue/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-4 h-4 lg:w-5 lg:h-5 text-logo-blue" />
                  </div>
                  <div className="text-left">
                    <span className="text-white font-semibold text-sm lg:text-base">{feature.title}</span>
                    <span className="text-slate-text ml-1 lg:ml-2 text-sm lg:text-base">{feature.description}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* AI badge */}
            <div className="mt-6 lg:mt-8 inline-flex items-center gap-2 px-3 lg:px-4 py-2 lg:py-3 glass-card rounded-lg max-w-fit mx-auto lg:mx-0 gpu-accelerated">
              <div className="w-2 h-2 rounded-full bg-logo-blue animate-pulse" />
              <span className="text-[10px] lg:text-xs text-slate-text font-mono">
                Roadmap intelligence is designed to stay human-reviewed and audit logged.
              </span>
            </div>
          </div>

          {/* Right content - Visuals */}
          <div className="flex-1 mt-10 lg:mt-0">
            {/* Scene - hidden on mobile */}
            <div className="hidden lg:block mb-6 h-64 rounded-xl overflow-hidden gradient-border">
              <img
                src="/photos/ai.jpg"
                alt="Analyst reviewing operational data in the lab"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Mobile scene */}
            <div className="lg:hidden mb-6 h-48 rounded-xl overflow-hidden gradient-border">
              <img
                src="/photos/ai.jpg"
                alt="Analyst reviewing operational data in the lab"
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
                  Operational Overview (Roadmap)
                </span>
              </div>
              <img
                src="/photos/ai-dashboard.jpg"
                alt="Operational overview analytics"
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
