import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Platform', href: '#platform' },
  { label: 'Compliance', href: '#compliance' },
  { label: 'Security', href: '#security' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled
          ? 'bg-navy/95 backdrop-blur-lg border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-[7vw] py-3 lg:py-4 flex items-center justify-between">
        {/* Logo - Icon + Text */}
        <a href="#" className="flex items-center gap-2.5 lg:gap-3">
          <img 
            src="/logo-icon-hd.png" 
            alt="" 
            className="h-8 w-8 lg:h-10 lg:w-10"
          />
          <span className="text-lg lg:text-xl font-bold text-white tracking-tight">
            AIClinTrack
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-sm text-slate-text hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA button - desktop */}
        <div className="hidden md:block">
          <Button
            variant="outline"
            size="sm"
            className="border-logo-blue text-logo-blue hover:bg-logo-blue hover:text-white transition-all duration-300 text-xs lg:text-sm"
          >
            Request Demo
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-navy/98 backdrop-blur-lg border-t border-white/5 px-4 sm:px-6 py-4 transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 visible max-h-80'
            : 'opacity-0 invisible max-h-0'
        } overflow-hidden`}
      >
        <div className="flex flex-col gap-3">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-sm text-slate-text hover:text-white transition-colors py-2"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="border-logo-blue text-logo-blue hover:bg-logo-blue hover:text-white transition-all duration-300 mt-2 w-full"
          >
            Request Demo
          </Button>
        </div>
      </div>
    </nav>
  );
}
