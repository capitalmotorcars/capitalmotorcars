import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { JsonLd } from '@/components/JsonLd';
import { TradeInValueForm } from '@/components/forms/TradeInValueForm';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';
import { renderSEOHeading } from '@/utils/seoUtils';
import { motion } from 'framer-motion';
import tradeInBg from '@/assets/trade-in.avif';

export default function TradeInValuePage() {
  const { ref, isRevealed } = useScrollReveal();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  } as const;

  return (
    <Layout>
      <SEO
        title="Trade-In Value & Lease Upgrades in New York & New Jersey | Capital Motor Cars"
        description="Trade-in value requests in New Jersey and New York from Capital Motor Cars. Appraise your current vehicle and upgrade into your next lease."
        seoKeywords={['trade in value New Jersey', 'trade in value New York', 'vehicle appraisal NJ', 'lease upgrade trade in', 'Capital Motor Cars trade in']}
        ogImage="https://www.capitalmotorcars.com/shared-img.png"
        canonicalPath="/trade-in-value"
      />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Trade-In Value Request",
        "description": "Submit your vehicle for a trade-in valuation and receive a competitive offer.",
        "url": "https://www.capitalmotorcars.com/trade-in-value"
      }} />

      <section className="pt-16 lg:pt-20">
        <div id="trade-in-value" className="relative h-full flex flex-col">
          <div className="absolute inset-0 bg-white dark:bg-[hsl(0,0%,4%)]" aria-hidden />

          {/* Content */}
          <div ref={ref} className={cn('relative z-10 flex-1 flex flex-col', 'scroll-reveal', isRevealed && 'revealed')}>
            <div className="relative z-50 w-full min-h-[30vh] md:min-h-[45vh] pt-24 md:pt-32 pb-8 px-4 lg:px-8 flex flex-col items-center justify-center text-center">
              {/* Photo band: sized by the text it sits behind, so white text never runs past it */}
              <div className="absolute inset-0 -z-10 overflow-hidden bg-black" aria-hidden>
                <motion.img
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1.05, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              src={tradeInBg}
              alt=""
              className="w-full h-full object-cover object-center blur-[1.5px]"
              aria-hidden
            />
                <div className="absolute inset-0 bg-black/60" />
                {/* Soft fade, kept inside the bottom padding so it never sits behind text */}
                <div className="absolute inset-x-0 bottom-0 h-7 bg-gradient-to-b from-transparent to-white dark:to-[hsl(0,0%,4%)]" />
              </div>
              <motion.h1
                {...fadeInUp}
                transition={{ ...fadeInUp.transition, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white pb-2 md:pb-4 xl:pb-6 tracking-tight text-center"
              >
                {renderSEOHeading("Trade-In Value & Lease Upgrades in New York & New Jersey | Capital Motor Cars")}
              </motion.h1>
              <motion.p
                {...fadeInUp}
                transition={{ ...fadeInUp.transition, delay: 0.2 }}
                className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white/80 max-w-3xl xl:max-w-5xl mx-auto"
              >
                Looking to trade-in your car? Get max value for your current vehicle and upgrade to a new lease with Zero Down in NJ. Get a Quote!
              </motion.p>
            </div>

            {/* Form Section */}
            <div className="relative bg-white dark:bg-black h-full py-12 md:py-16 z-10">
              <div className="mx-auto px-4 lg:px-8 xl:px-12">
                <div className="max-w-3xl mx-auto">
                  <div className="glass-card-theme form-card-theme p-6 sm:p-8 md:p-10 xl:p-12 rounded-xl scroll-mt-24">
                    <TradeInValueForm />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
