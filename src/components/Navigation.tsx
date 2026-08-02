import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'CTMS', to: '/ctms' },
  { label: 'eTMF', to: '/etmf' },
  { label: 'EDC', to: '/edc' },
  { label: 'IWRS', to: '/iwrs' },
  { label: 'Contact', to: '/contact' },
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

  const closeMenu = () => setIsMobileMenuOpen(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors ${isActive ? 'text-white' : 'text-slate-text hover:text-white'}`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled ? 'bg-navy/95 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-[7vw] py-3 lg:py-4 flex items-center justify-between">
        {/* Logo → home */}
        <Link to="/" className="flex items-center gap-2.5 lg:gap-3" aria-label="AIClinTrack home">
          <img
            src="/logo-icon-hd.png"
            alt=""
            className="h-8 w-8 lg:h-10 lg:w-10"
            width={40}
            height={40}
          />
          <span className="text-lg lg:text-xl font-bold text-white tracking-tight">AIClinTrack</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* CTA button - desktop */}
        <div className="hidden md:block">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-logo-blue text-logo-blue bg-transparent hover:bg-logo-blue hover:text-white transition-all duration-300 text-xs lg:text-sm"
          >
            <Link to="/demo">Request Demo</Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!isMobileMenuOpen}
        className="md:hidden bg-navy/98 backdrop-blur-lg border-t border-white/5 px-4 sm:px-6 py-4"
      >
        <div className="flex flex-col gap-3">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-logo-blue text-logo-blue bg-transparent hover:bg-logo-blue hover:text-white transition-all duration-300 mt-2 w-full"
          >
            <Link to="/demo" onClick={closeMenu}>
              Request Demo
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
