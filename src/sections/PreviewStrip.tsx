import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const previewCards: { title: string; image: string; alt: string }[] = [
  { title: 'CTMS Site Activation', image: '/photos/preview-ctms.jpg', alt: 'CTMS site activation' },
  { title: 'Regulatory Dashboard', image: '/photos/preview-regulatory.jpg', alt: 'Regulatory dashboard' },
  { title: 'Audit Trail', image: '/photos/preview-audit.jpg', alt: 'Audit trail records' },
  { title: 'eTMF Viewer', image: '/photos/preview-etmf.jpg', alt: 'eTMF document viewer' },
  { title: 'EDC Entry Screen', image: '/photos/preview-edc.jpg', alt: 'EDC data entry screen' },
  { title: 'IWRS Randomization', image: '/photos/preview-iwrs.jpg', alt: 'IWRS randomization samples' },
];

export default function PreviewStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      const cards = cardsRef.current?.querySelectorAll('.preview-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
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
      className="relative w-full py-16 lg:py-24 bg-transparent overflow-hidden z-[70]"
    >
      {/* Radial gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(13, 114, 179, 0.08) 0%, transparent 50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-8 lg:mb-10 px-4 gpu-accelerated">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
            See the Platform
          </h2>
        </div>

        {/* Cards strip */}
        <div
          ref={cardsRef}
          className="flex gap-4 lg:gap-5 px-4 sm:px-6 lg:px-[6vw] overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
        >
          {previewCards.map((card, index) => (
            <div
              key={index}
              className="preview-card flex-shrink-0 w-[260px] sm:w-[280px] lg:w-[300px] glass-card rounded-xl overflow-hidden snap-start gpu-accelerated"
            >
              {/* Logo blue accent line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-logo-blue" />

              <div className="relative overflow-hidden h-36 sm:h-40 lg:h-44">
                <img
                  src={card.image}
                  alt={card.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-3 lg:p-4">
                <p className="text-xs lg:text-sm font-medium text-white text-center">
                  {card.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint for mobile */}
        <div className="lg:hidden text-center mt-4">
          <span className="text-xs text-slate-text/50 font-mono">Swipe to see more</span>
        </div>
      </div>
    </section>
  );
}
