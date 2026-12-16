import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useHeroAnimation } from '@/hooks/useHeroAnimation';
import { ArrowRight, ChevronDown, Sparkles, SearchCheckIcon } from 'lucide-react';
import { renderSEOHeading } from '@/utils/seoUtils';
import { Marquee } from '@/components/ui/Marquee';
import { brands, BrandCard } from '@/components/home/BrandsCarousel';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ContactForm } from '@/components/forms/ContactForm';

export function HeroSection() {
  const heroAnimated = useHeroAnimation();
  const [isQuoteDialogOpen, setIsQuoteDialogOpen] = useState(false);

  const avatars = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
  ];

  const animate = heroAnimated ? 'animate-in' : '';

  const GOOGLE_REVIEWS_URL =
    'https://www.google.com/maps/place/Capital+Motor+Cars/@40.711126,-74.3121501,17z/data=!4m8!3m7!1s0x89c3ae77e0e1e011:0x703671ec4629582b!8m2!3d40.711126!4d-74.3121501!9m1!1b1!16s%2Fg%2F11bw4qxc8f?entry=ttu&g_ep=EgoyMDI2MDkzMC4wIKXMDSoASAFQAw%3D%3D';

  const scrollToNext = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen md:min-h-[100dvh] flex flex-col overflow-hidden hero-section bg-transparent " style={{ position: 'relative', transform: 'translateZ(0)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-16 md:pt-20 lg:pt-24 xl:pt-28 flex-1 flex flex-col min-h-0 items-center justify-center" style={{ position: 'relative', transform: 'translate3d(0, 0, 0)', willChange: 'auto' }}>
        <div className="w-full max-w-7xl xl:max-w-[90rem] mx-auto flex flex-col items-center gap-10 md:gap-12 xl:gap-10 pt-0 md:pt-14" style={{ position: 'relative', transform: 'translate3d(0, 0, 0)', willChange: 'auto' }}>
          <div className="flex flex-col items-center text-center gap-2 md:gap-6 xl:gap-8 w-full max-w-4xl xl:max-w-6xl ">
            <h1
              className={` text-3xl md:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight hero-animate text-section ${animate}`}
            >
              <span className="text-gradient-heading-dark">{renderSEOHeading("New York & New Jersey's Trusted Auto Broker | Best Car Lease Deals, Auto Leasing, Luxury Car Leasing & Free Delivery")}</span>
            </h1>



            <div className="flex flex-col items-center gap-3 xl:gap-5 w-full sm:w-auto ">
              <h2 className={`text-sm font-semibold sm:text-sm md:text-base lg:text-lg xl:text-xl w-full max-w-[620px] xl:max-w-[750px] leading-snug text-white dark:text-white/90 hero-animate delay-1 ${animate}`}>
                Experience stress-free car leasing and auto leasing with Capital Motor Cars. We negotiate the best car lease deals, monthly car lease deals, SUV lease deals, and luxury car leasing options in New Jersey.
              </h2>
              <div className={`flex flex-row items-center gap-3 xl:gap-4 w-full sm:w-auto hero-animate delay-2 ${animate}`}>
                <MagneticButton strength={0.45} className="w-full sm:w-auto min-w-0">
                  <Button
                    asChild
                    size="lg"
                    className="w-full sm:w-auto h-11 sm:h-12 xl:h-14 rounded-lg xl:rounded-xl border border-accent/40 bg-accent/70 hover:bg-accent-hover hover:border-accent text-accent-foreground font-semibold xl:font-bold px-6 sm:px-8 xl:px-10 text-sm sm:text-base xl:text-lg glow-blue shadow-[0_2px_12px_hsl(214_77%_50%_/_0.25)] hover:shadow-[0_4px_18px_hsl(214_77%_55%_/_0.45)] backdrop-blur-sm"
                  >
                    <Link to="/credit-application" className="flex items-center gap-2 xl:gap-3">
                      Credit Application
                      <ArrowRight className=" w-4 h-4 xl:w-5 xl:h-5" />
                    </Link>
                  </Button>
                </MagneticButton>
                <MagneticButton strength={0.35} className="w-full sm:w-auto min-w-0">
                  <Button
                    onClick={() => setIsQuoteDialogOpen(true)}
                    variant="ghost"
                    size="lg"
                    className="w-full sm:w-auto h-11 sm:h-12 xl:h-14 rounded-lg xl:rounded-xl border border-white/50 hover:border-white/80 hover:text-white/80 bg-white/20 dark:bg-white/[0.06] text-white/90 dark:text-white/90 hover:bg-white/15 dark:hover:bg-white/10 font-medium xl:font-semibold px-6 xl:px-10 text-sm sm:text-base xl:text-lg shadow-md shadow-black/5 dark:shadow-black/20 backdrop-blur-sm hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-black/30 cursor-pointer"
                  >
                    <span className="flex items-center gap-2 xl:gap-3">
                      Free Quote in Minutes
                      <SearchCheckIcon className=" w-4 h-4 xl:w-5 xl:h-5" />
                    </span>
                  </Button>
                </MagneticButton>
              </div>

              {/* Customers & Google Reviews - Show below buttons on mobile, above brands on desktop */}
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-5 hero-animate cursor-pointer hover:opacity-80 transition-opacity pt-4 sm:hidden ${animate}`}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex -space-x-2 sm:-space-x-3">
                    {avatars.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`Capital Motor Cars verified client ${i + 1}`}
                        className="w-8 h-8  md:w-12 md:h-12 xl:w-14 xl:h-14 rounded-full border-2 sm:border-[3px] xl:border-4 border-background dark:border-[hsl(0_0%_3%)] object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 xl:px-6 xl:py-3 rounded-full text-sm sm:text-base md:text-md xl:text-lg font-semibold xl:font-bold bg-muted/80 dark:bg-white/10 border border-border dark:border-white/10 text-foreground dark:text-white">
                    15k+ Customers
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 sm:gap-2.5 xl:gap-3 px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 xl:px-6 xl:py-3 rounded-full text-sm sm:text-base md:text-md xl:text-lg font-semibold xl:font-bold bg-muted/80 dark:bg-white/10 border border-border dark:border-white/10 text-foreground dark:text-white">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 xl:w-7 xl:h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  <span className="text-blue-700 dark:text-accent" aria-hidden>★★★★★</span>
                  5/5 on Google
                </span>
              </a>
            </div>
          </div>

          {/* Brands strip */}
          <div className="w-full flex flex-col items-center gap-0">
            <span className="uppercase tracking-[0.18em] font-medium text-xs  md:text-md xl:text-lg text-white/60">
              Trusted by famous brands
            </span>
            <div className="relative w-full [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] [mask-size:100%_100%] [mask-repeat:no-repeat]">
              <style>{`
                .brands-marquee-wrapper {
                  scrollbar-width: none !important;
                  -ms-overflow-style: none !important;
                  cursor: grab;
                }
                .brands-marquee-wrapper:active {
                  cursor: grabbing;
                }
                .brands-marquee-wrapper * {
                  cursor: grab !important;
                  pointer-events: auto !important;
                }
                .brands-marquee-wrapper:active * {
                  cursor: grabbing !important;
                }
                .brands-marquee-wrapper::-webkit-scrollbar {
                  display: none !important;
                  width: 0 !important;
                  height: 0 !important;
                }
              `}</style>
              <Marquee
                pauseOnHover={false}
                allowScroll={true}
                label="brand logos"
                className="brands-marquee-wrapper [--duration:60s] [--gap:1rem] select-none"
                style={{ WebkitOverflowScrolling: 'touch' }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  const container = e.currentTarget;
                  const startX = e.pageX - container.offsetLeft;
                  const scrollLeft = container.scrollLeft;
                  let isDragging = true;

                  const onMouseMove = (e: MouseEvent) => {
                    if (!isDragging) return;
                    e.preventDefault();
                    const x = e.pageX - container.offsetLeft;
                    const walk = (x - startX) * 2;
                    container.scrollLeft = scrollLeft - walk;
                  };

                  const onMouseUp = () => {
                    isDragging = false;
                    document.removeEventListener('mousemove', onMouseMove);
                    document.removeEventListener('mouseup', onMouseUp);
                  };

                  document.addEventListener('mousemove', onMouseMove);
                  document.addEventListener('mouseup', onMouseUp);
                }}
              >
                {brands.map((brand) => (
                  <BrandCard
                    key={brand.name}
                    name={brand.name}
                    logo={brand.logo}
                    variant="card"
                  />
                ))}
              </Marquee>
            </div>

          </div>
          {/* Customers & Google Reviews - Show above brands on desktop */}
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-5 xl:gap-6 hero-animate cursor-pointer hover:opacity-80 transition-opacity ${animate}`}
          >
            <div className="flex items-center gap-3 sm:gap-4 xl:gap-5">
              <div className="flex -space-x-2 sm:-space-x-3 xl:-space-x-4">
                {avatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Capital Motor Cars verified client ${i + 1}`}
                    className="w-8 h-8  md:w-12 md:h-12 rounded-full border-2 sm:border-[3px] border-background dark:border-[hsl(0_0%_3%)] object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
              <span className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 xl:px-6 xl:py-3 rounded-full text-sm sm:text-base md:text-md xl:text-lg font-semibold xl:font-bold bg-muted/80 dark:bg-white/10 border border-border dark:border-white/10 text-foreground dark:text-white">
                15k+ Customers
              </span>
            </div>
            <span className="inline-flex items-center gap-2 sm:gap-2.5 xl:gap-3 px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 xl:px-6 xl:py-3 rounded-full text-sm sm:text-base md:text-md xl:text-lg font-semibold xl:font-bold bg-muted/80 dark:bg-white/10 border border-border dark:border-white/10 text-foreground dark:text-white">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 xl:w-7 xl:h-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <span className="text-blue-700 dark:text-accent" aria-hidden>★★★★★</span>
              5/5 on Google
            </span>
          </a>
        </div>

      </div>

      {/* Animated scroll-down arrow - flex mt-auto for reliable bottom placement on Safari */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll to next section"
        className="mt-auto shrink-0 w-full flex justify-center items-center text-white/90 hover:text-white transition-colors pt-4 pb-8 md:pb-4 z-10"
      >
        <ChevronDown className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 hero-scroll-arrow" aria-hidden />
      </button>


      {/* Free Quote Dialog Modal */}
      <Dialog open={isQuoteDialogOpen} onOpenChange={setIsQuoteDialogOpen}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden border-none bg-transparent">
          <div className="relative bg-background p-6 md:p-10 rounded-[2.5rem] border-2 border-border shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="text-center mb-8">
              <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2 block">
                Instant Lease Quote
              </span>
              <DialogTitle className="text-3xl md:text-4xl font-black tracking-tight text-foreground uppercase mb-2">
                Free Quote in <span className="text-accent italic">Minutes</span>
              </DialogTitle>
              <DialogDescription className="text-base text-muted-foreground leading-relaxed">
                Tell us what vehicle or monthly budget you have in mind. Our Springfield NJ broker team will return a transparent wholesale lease quote with zero showroom markups.
              </DialogDescription>
            </div>
            {isQuoteDialogOpen && (
              <ContactForm
                key={isQuoteDialogOpen ? 'open' : 'closed'}
                source="hero_free_quote_dialog"
                compact
                autoCloseAfterMs={20000}
                onAutoClose={() => setIsQuoteDialogOpen(false)}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
