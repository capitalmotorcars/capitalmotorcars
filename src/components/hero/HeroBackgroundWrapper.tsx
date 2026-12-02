import { useEffect, useState } from 'react';
import { useParallax } from '@/hooks/useParallax';
import heroBg from '@/assets/bg-dealer.jpg';
import mobileHeroBg1 from '@/assets/cayenne-mobile.jpg';

import { HeroSpotlight } from '@/components/hero/HeroSpotlight';

interface HeroBackgroundWrapperProps {
  children: React.ReactNode;
}

/**
 * Wraps Hero + How It Works (or any children) so one background image
 * fills the entire area. Keep HeroSection and HowItWorksSection as
 * separate components; this div provides the shared background.
 */
export function HeroBackgroundWrapper({ children }: HeroBackgroundWrapperProps) {
  const { ref: parallaxRef } = useParallax({ speed: 1.08 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="relative min-h-screen md:min-h-[100dvh] bg-black dark:bg-[hsl(0,0%,4%)] " style={{ position: 'relative', transform: 'translateZ(0)' }}>
      {/* Mobile background - completely separate, no parallax */}
      {!isDesktop && (
        <div
          className="absolute top-0 left-0 right-0 h-full overflow-hidden md:hidden"
          aria-hidden
          style={{ transform: 'translateZ(0)', willChange: 'auto', position: 'absolute' }}
        >
          <img
            src={mobileHeroBg1}
            alt="Capital Motor Cars Luxury Showroom and Vehicle Delivery"
            width={1920}
            height={1080}
            loading="eager"
            decoding="async"
            fetchpriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-70 dark:opacity-45"
            style={{ transform: 'none', willChange: 'auto' }}
          />
        </div>
      )}
      {/* Desktop background - only mounted on md+ so mobile never pre-fetches it */}
      {isDesktop && (
        <div
          ref={parallaxRef}
          className="absolute top-0 left-0 right-0 h-full overflow-hidden hidden md:block"
          aria-hidden
        >
          <img
            src={heroBg}
            alt="Capital Motor Cars Luxury Showroom and Vehicle Delivery"
            width={1920}
            height={1080}
            loading="eager"
            decoding="async"
            fetchpriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-75 dark:opacity-45 transition-transform duration-200 ease-out"
          />
        </div>
      )}
      <HeroSpotlight />
      {/* Subtler gradient fade to bottom content */}



      <div className="relative z-10" style={{ position: 'relative', transform: 'translateZ(0)' }}>{children}</div>

    </div>
  );
}
