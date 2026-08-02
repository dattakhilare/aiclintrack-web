import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import RouteHead from '@/components/RouteHead';
import AuroraBackground from '@/components/AuroraBackground';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared application shell: navigation, routed content, footer and
 * head-metadata synchronisation. Also owns global GSAP configuration,
 * reduced-motion handling and scroll restoration on navigation.
 */
export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    gsap.defaults({ ease: 'power2.out', duration: 0.5 });
    ScrollTrigger.defaults({ toggleActions: 'play none none reverse' });

    // Respect reduced-motion: complete any scroll-driven reveals immediately so
    // no content is ever left hidden, and disable further scrub animations.
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(() => {
      if (prefersReduced) {
        ScrollTrigger.getAll().forEach((st) => {
          const anim = st.animation;
          if (anim) anim.progress(1).kill();
          st.kill();
        });
        gsap.globalTimeline.progress(1);
      }
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      window.clearTimeout(timer);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [pathname]);

  // Reset scroll position on route change.
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return (
    <div className="relative bg-navy min-h-screen overflow-x-hidden">
      <AuroraBackground />
      <RouteHead />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:bg-logo-blue focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
