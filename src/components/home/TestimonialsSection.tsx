import * as React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion } from 'motion/react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Marquee, useIsMarqueeCopy } from '@/components/ui/Marquee';
import { Star, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const dialogFadeTransition = { type: 'tween' as const, duration: 0.4, ease: 'easeOut' as const };
const cardClass = cn(
  'rounded-2xl border bg-card overflow-hidden',
  'border-border dark:border-white/20 dark:bg-white/[0.03] dark:border-white/5 dark:shadow-black/30',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
);
const dialogPanelClass = cn(
  cardClass,
  'dark:bg-[#121212] dark:border-white/5 dark:shadow-black/30',
);

const testimonials = [
  {
    quote: "I recently leased my 2024 BMW from Capital Motor Cars & I have to say my experience was 10000/10. I couldn't be more happy with the entirety of the service. From start to finish it was so good. Henry really took care of everything, he made the entire process seamless. Not only did he find the exact vehicle I wanted but he also got me a way better number than my local dealership AND delivered the vehicle to my home. Justin delivered the car and was very pleasant, he answered all of my questions. They have gained a new client and I will confidently refer them to friends and family. Thank you again Henry!",
    author: 'K L',
    stars: 5,
  },
  {
    quote: "This review serves to express my sincere appreciation for the outstanding sales service Chris at Capital Motors has given me throughout my x5 lease. Chris went above and beyond to make sure I purchased the SUV I was most comfortable with. He gave me suggestions and his advice, but was in no way pushy what-so-ever. After I decided on an X5, the process was absolutely painless and QUICK!! Chris' professional demeanor, attention to detail, and exceptional service is what will keep me coming back. I look forward to doing business with you again in the future. I would never even consider going elsewhere or working with any other sales professional. Thank you once again for being my trusted car advisor and you assessing my need accurately, exceeding my expectations and delivering on your promises. Delivery was beautiful and such a convenience - right to my home! I felt like family by the end of it all.",
    author: 'Dina Ishak Manasra',
    stars: 5,
  },
  {
    quote: "It was delightful working with Chris from Capital Motor Cars! In a time where getting a car is impossible, Chris made it possible! I was able to build my X5 and have it delivered in 4 weeks! I went to several BMW dealers that had 3-4 month wait time and no promise of having it exactly as ordered due to chip/part shortages. Chris was very patient and helpful when building my truck and suggested some items I would have never considered. I am beyond happy I went with his suggestion. Capital Motor Cars offered me a great price for my pre-owned vehicle-much higher than dealer trade in. The process from the beginning was super easy, fast and pick up/delivery was efficient. The delivery crew was professional, on time and helpful in explaining the car to me! Excellent all around and highly recommended.",
    author: 'Michelle Catalano',
    stars: 5,
  },
  {
    quote: "Dave B. was incredible! Answered my many many questions and made me feel very comfortable with my new car! Mike M. made the transaction so easy and smooth! I will certainly be working with both Dave and Mike in the future! Thank you!!! Wonderful guys!",
    author: 'Mia Carratura',
    stars: 5,
  },
  {
    quote: "Working with Chris at Capital Motors Cars was an amazing experience! It was difficult for me to find new car for a good price, but Chris made the possible for me. When wanting to build my BMW X5, they had everything I wanted and Chris answered every question I had about the car and the company. The car was delivered right on time. The delivery was extremely fast and the car is beautiful. I had no complaints at all about the car once it first arrived, and it still looks as perfect as it did when I first laid my eyes on it. Capital Motor Cars made everything convenient for me and as simple as it could get.",
    author: 'Robert Smolyansky',
    stars: 5,
  },
  {
    quote: "Been using capital motor cars since 2017. Amazing prompt service always. Capital motor cars always makes my dreams come true. Couldn't be happier with my new 2024 Acura TLX",
    author: 'Barry Stapert',
    stars: 5,
  },
  {
    quote: "CMC is a class act!! Dealing with Mike from start to finish was amazing. Attention to detail with sourcing exact cars together was professional communication along the process. No stress and everything was completed and ready to drive. The only way to go with all leases in the future will be to recommend Mike to all contacts.",
    author: 'Scott Stone',
    stars: 5,
  },
  {
    quote: "Mike Minerva from capital motors was excellent. He was patient, knowledgeable, and is passionate about his work and delivered on our goals. The truck was delivered to me and paperwork was signed. He went above and beyond. He was recommended to me and I've already recommended him to a few friends that are using him. I would not buy or lease a car the traditional way again. Mike is my guy.",
    author: 'John Termini',
    stars: 5,
  },
];

function TestimonialCard({
  quote,
  author,
  stars,
}: {
  quote: string;
  author: string;
  stars: number;
}) {
  // Kept per card: the marquee repeats each card, and shared state would open every copy at once.
  const [open, setOpen] = React.useState(false);
  const isCopy = useIsMarqueeCopy();
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          tabIndex={isCopy ? -1 : undefined}
          className={cn(
            'relative flex w-[340px] shrink-0 cursor-pointer flex-col rounded-xl border p-5 md:p-6 text-left',
            'bg-white/90 border-border/80 shadow-black/5',
            'dark:bg-white/[0.03] dark:border-white/5 dark:shadow-black/30',
            'backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:border-accent/30',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
          )}
        >
          <div className="flex gap-0.5 mb-3 text-amber-500" role="img" aria-label={`${stars} out of 5 stars`}>
            {Array.from({ length: stars }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
            ))}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4 flex-1">{quote}</p>
          <p className="mt-4 text-xs font-semibold text-foreground">{author}</p>
          <span className="sr-only">Read full review</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            className="fixed inset-0 z-50 bg-black/5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={dialogFadeTransition}
          />
        </Dialog.Overlay>
        <Dialog.Content asChild aria-describedby={undefined}>
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={dialogFadeTransition}
            onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <div className={cn(dialogPanelClass, 'w-full max-w-lg p-6 md:p-8 max-h-[85vh] overflow-y-auto')}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex gap-0.5 mb-3 text-amber-500" role="img" aria-label={`${stars} out of 5 stars`}>
                    {Array.from({ length: stars }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                    ))}
                  </div>
                  <Dialog.Title className="text-xl font-semibold text-foreground">{author}</Dialog.Title>
                </div>
                <Dialog.Close asChild>
                  <button type="button" className="shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Close">
                    <X className="h-5 w-5" />
                  </button>
                </Dialog.Close>
              </div>
              <p className="mt-4 text-muted-foreground leading-relaxed whitespace-pre-line">{quote}</p>
              <a
                href="https://www.google.com/maps/place/Capital+Motor+Cars/@40.711126,-74.3121501,17z/data=!4m8!3m7!1s0x89c3ae77e0e1e011:0x703671ec4629582b!8m2!3d40.711126!4d-74.3121501!9m1!1b1!16s%2Fg%2F11bw4qxc8f?entry=ttu&g_ep=EgoyMDI2MDkzMC4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-muted/80 dark:bg-white/10 border border-border dark:border-white/10 text-foreground dark:text-white hover:bg-muted dark:hover:bg-white/15 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span>Read more reviews</span>
              </a>
            </div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}



export function TestimonialsSection() {
  const { ref, isRevealed } = useScrollReveal();

  return (
    <section id="what-our-clients-say" className="py-16 lg:py-20 scroll-mt-24">
      <div ref={ref} className={cn('scroll-reveal', isRevealed && 'revealed')}>
        <div className="container mx-auto px-4 lg:px-8 mb-6 md:mb-10">
          <SectionHeading
            title="What Our Clients Say"
            subtitle="Real experiences from people who leased with us"
          />
        </div>

        <div className="relative flex w-full max-w-[100rem] items-center justify-center overflow-hidden mx-auto px-4 lg:px-8">
          <Marquee label="client reviews" pauseOnHover className="[--duration:60s] [--gap:1.5rem]">
            {testimonials.map((t, i) => (
              <TestimonialCard
                key={i}
                quote={t.quote}
                author={t.author}
                stars={t.stars}
              />
            ))}
          </Marquee>
          {/* Final corrected shadows: light mode (white), dark mode (hsl(0,0%,4%)) */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 md:w-48 bg-gradient-to-r from-white dark:from-black/[0.02] to-transparent z-[1]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 md:w-48 bg-gradient-to-l from-white dark:from-black/[0.02] to-transparent z-[1]" />
        </div>
      </div>
    </section>
  );
}
