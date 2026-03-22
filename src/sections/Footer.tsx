import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
  'Security',
  'Compliance',
  'Platform Overview',
  'Request Demo',
];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Simple fade-in animation on scroll
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className="relative w-full py-12 lg:py-16 bg-navy overflow-hidden z-[90]"
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-20" />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 px-4 sm:px-6 lg:px-[7vw] gpu-accelerated">
        {/* Contact block */}
        <div className="mb-6 lg:mb-8 text-center lg:text-left">
          <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 lg:mb-4">Contact</h3>
          <a
            href="mailto:info@aiclintrack.com"
            className="inline-flex items-center gap-2 text-logo-blue hover:text-logo-light transition-colors justify-center lg:justify-start"
          >
            <Mail className="w-4 h-4" />
            <span className="font-mono text-xs lg:text-sm">info@aiclintrack.com</span>
          </a>
        </div>

        {/* Divider line */}
        <div className="w-full h-px bg-white/10 mb-6 lg:mb-8" />

        {/* Footer bottom */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 lg:gap-6">
          {/* Logo and tagline - Icon + Text */}
          <div className="text-center lg:text-left">
            <div className="flex items-center gap-2 mb-2">
              <img 
                src="/logo-icon-hd.png" 
                alt="" 
                className="h-6 w-6 lg:h-7 lg:w-7"
              />
              <span className="text-base lg:text-lg font-bold text-white tracking-tight">
                AIClinTrack
              </span>
            </div>
            <p className="text-xs lg:text-sm text-slate-text">
              Unified Clinical Trial Intelligence
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
            {footerLinks.map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-xs lg:text-sm text-slate-text hover:text-logo-blue transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 lg:mt-12 pt-4 lg:pt-6 border-t border-white/5 text-center lg:text-left">
          <p className="text-[10px] lg:text-xs text-slate-text/50">
            © {new Date().getFullYear()} AIClinTrack. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
