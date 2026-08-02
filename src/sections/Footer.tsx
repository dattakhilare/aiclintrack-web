import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin } from 'lucide-react';
import BrandMark from '@/components/BrandMark';

gsap.registerPlugin(ScrollTrigger);

const platformLinks = [
  { label: 'CTMS', to: '/ctms' },
  { label: 'eTMF foundation', to: '/etmf' },
  { label: 'EDC (evolving)', to: '/edc' },
  { label: 'IWRS (evolving)', to: '/iwrs' },
];

const companyLinks = [
  { label: 'Request a demo', to: '/demo' },
  { label: 'Contact', to: '/contact' },
  { label: 'Home', to: '/' },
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
      className="relative w-full py-12 lg:py-16 bg-transparent overflow-hidden z-[90]"
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-20" />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 px-4 sm:px-6 lg:px-[7vw] gpu-accelerated">
        {/* Top: brand + link columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-8 lg:mb-10">
          {/* Brand + contact */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
              <BrandMark className="h-7 w-7" />
              <span className="text-lg font-bold text-white tracking-tight">AIClinTrack</span>
            </div>
            <p className="text-xs lg:text-sm text-slate-text mb-4 max-w-xs mx-auto md:mx-0">
              Clinical trial management software for sponsors and CROs.
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:info@aiclintrack.com"
                  className="inline-flex items-center gap-2 text-logo-blue hover:text-logo-light transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs lg:text-sm">info@aiclintrack.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919834539070"
                  className="inline-flex items-center gap-2 text-slate-text hover:text-logo-light transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs lg:text-sm">+91 98345 39070</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-slate-text justify-center md:justify-start">
                <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span className="text-xs lg:text-sm">Pune, India</span>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <nav aria-label="Platform" className="text-center md:text-left">
            <h3 className="text-sm font-semibold text-white mb-3">Platform</h3>
            <ul className="space-y-2">
              {platformLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-xs lg:text-sm text-slate-text hover:text-logo-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company" className="text-center md:text-left">
            <h3 className="text-sm font-semibold text-white mb-3">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-xs lg:text-sm text-slate-text hover:text-logo-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider line */}
        <div className="w-full h-px bg-white/10 mb-6" />

        {/* Copyright */}
        <div className="text-center md:text-left">
          <p className="text-[10px] lg:text-xs text-slate-text/50">
            © {new Date().getFullYear()} AIClinTrack. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
