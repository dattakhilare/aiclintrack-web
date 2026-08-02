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
      className="relative w-full py-16 lg:py-28 bg-transparent overflow-hidden z-[80]"
    >
      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-[7vw]">
        <div
          ref={contentRef}
          className="relative max-w-5xl mx-auto text-center gpu-accelerated overflow-hidden rounded-3xl gradient-border shimmer px-6 sm:px-10 py-14 lg:py-20"
        >
          {/* Glow wash inside the card */}
          <div
            className="absolute inset-0 -z-10 opacity-80"
            style={{
              background:
                'radial-gradient(ellipse at 30% 20%, rgba(59,130,246,0.25), transparent 60%), radial-gradient(ellipse at 75% 90%, rgba(139,92,246,0.22), transparent 60%)',
            }}
            aria-hidden="true"
          />

          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 mb-6 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan animate-pulse-glow" />
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] text-slate-text">
              Get started
            </span>
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 lg:mb-6">
            Modernize <span className="gradient-text">Clinical Trial Operations</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-text mb-2 lg:mb-3 max-w-2xl mx-auto">
            Built for sponsors, CROs and clinical operations teams evaluating clinical trial
            management software.
          </p>
          <p className="text-xs lg:text-sm text-slate-text/70 font-mono mb-8">
            A confidential demo is available upon request.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-aurora-gradient bg-[length:200%_auto] hover:bg-[position:100%_50%] text-white font-semibold px-6 sm:px-8 py-3 lg:py-4 rounded-xl transition-all duration-500 shadow-glow hover:shadow-glow-lg text-sm sm:text-base"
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
              className="border-white/15 text-white bg-white/5 hover:bg-white/10 hover:text-white font-medium px-6 sm:px-8 py-3 lg:py-4 rounded-xl transition-all duration-300 text-sm sm:text-base"
            >
              <Link to="/contact">Contact our team</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
