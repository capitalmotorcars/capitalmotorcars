import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { JsonLd, createServiceSchema, createFaqSchema } from '@/components/JsonLd';
import { ServiceHero } from '@/components/services/ServiceHero';
import { RelatedServices } from '@/components/services/RelatedServices';
import { TrustStatsBar } from '@/components/shared/TrustStatsBar';
import { CountyHubs } from '@/components/shared/CountyHubs';
import { ServiceSEOBlock } from '@/components/services/ServiceSEOBlock';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/forms/ContactForm';
import { motion } from 'framer-motion';
import {
  Check,
  ArrowRight,
  Sparkles,
  Droplets,
  ShieldCheck,
  Search,
  Zap,
  Phone,
  Eraser,
  Wind,
  Layers,
  Star
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const detailingSteps = [
  {
    icon: Eraser,
    title: "Decontaminate",
    description: "Multi stage wash and clay bar treatment to remove all surface impurities."
  },
  {
    icon: Wind,
    title: "Refresh",
    description: "Deep interior steam cleaning, leather conditioning, and odor elimination."
  },
  {
    icon: Layers,
    title: "Correct",
    description: "Precision machine polishing to remove swirls and restore mirro like clarity."
  },
  {
    icon: ShieldCheck,
    title: "Protect",
    description: "Application of high-grade sealants or ceramic coatings for lasting brilliance."
  }
];

const idealFor = [
  "Lease returns requiring a professional deep clean",
  "Vehicles being prepared for private sale or trade-in",
  "Owners looking to protect their paint with ceramic coatings",
  "Spilled liquids or stubborn interior stains"
];

const faqs = [
  { question: "What's the difference between a car wash and detailing?", answer: "A wash removes surface dirt. Detailing is a restorative process that deep-cleans every inch of the vehicle, corrects paint defects, and applies long-term protection." },
  { question: "How often should I have my car detailed?", answer: "For daily drivers, we recommend a full detail every 4-6 months to maintain the paint's integrity and keep the interior in 'like-new' condition." },
  { question: "Do you offer mobile detailing?", answer: "Through our network of elite partners, we can coordinate both on-site specialized detailing and mobile services depending on your location and needs." },
];

export default function DetailingPage() {

  return (
    <Layout>
      <SEO
        title="Pro Auto Detailing in New Jersey & New York | Capital Motor Cars"
        description="Auto detailing in New Jersey and New York from Capital Motor Cars. Book paint correction, ceramic coating, and interior detailing."
        seoKeywords={['auto detailing New Jersey', 'auto detailing New York', 'paint correction NJ', 'ceramic coating NY', 'Capital Motor Cars detailing']}
        ogImage="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=60"
        canonicalPath="/services/detailing"
      />
      <JsonLd data={[
        createServiceSchema({
          name: "Elite Auto Detailing Services",
          description: "Comprehensive interior and exterior auto detailing and paint protection solutions.",
          url: "https://www.capitalmotorcars.com/services/detailing"
        }),
        createFaqSchema(faqs),
      ]} />

      {/* Custom Hero Section (Services Style) */}
      <ServiceHero
        badge="Professional Results"
        title="Pro Auto Detailing in New Jersey & New York | Capital Motor Cars"
        highlightedTitle=""
        subtitle="Protect your lease or owned vehicle with our elite auto detailing in New Jersey & New York. Paint correction, ceramic coating, and deep interior cleaning. Call to Book!"
        heroImage="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=60"
        primaryAction={{ label: "Book Detail", href: "/contact" }}
        secondaryAction={{ label: "Call Us", href: "tel:+12015095555", icon: Phone }}
      />

      <TrustStatsBar />

      {/* Why Detail With Us (Benefits Split) */}
      <section className="py-12 md:py-20 w-full overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col mb-8 md:mb-16 justify-center items-start md:items-center">
            <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2">Benefits</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-black dark:text-white uppercase">
              Why Choose <span className="text-accent italic">Capital</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left: The "Why" */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 p-10 rounded-[3rem] border-2 border-border/40 dark:border-white/5 bg-muted/10 dark:bg-white/[0.02] relative overflow-hidden"
            >
              <div className="absolute top-[-3%] right-[-10%] md:top-[-4%] md:right-[-5%] p-6 opacity-[0.08] dark:opacity-[0.07] pointer-events-none">
                <Sparkles className="w-40 h-40 -rotate-12 text-accent" />
              </div>

              <h3 className="text-xs font-black uppercase tracking-[0.4em] text-accent mb-12 flex items-center gap-3">
                <Check className="w-5 h-5" /> The Advantage
              </h3>

              <div className="flex flex-col gap-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div className="flex flex-col gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Star className="w-6 h-6" />
                    </div>
                    <span className="text-lg font-black text-black dark:text-white tracking-tight leading-tight">Superior Aesthetics</span>
                    <p className="text-sm text-muted-foreground">Deep cleaning and paint correction that brings back that first day shine.</p>
                  </div>
                  <div className="flex flex-col gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <span className="text-lg font-black text-black dark:text-white tracking-tight leading-tight">Paint Protection</span>
                    <p className="text-sm text-muted-foreground">Ceramic sealants and waxes that guard your exterior from the Atlantic elements.</p>
                  </div>
                </div>

                {/* Whom is this for */}
                <div className="pt-12 border-t border-border/40 dark:border-white/10">
                  <h3 className="text-xs font-black uppercase tracking-[0.4em] text-accent mb-8 flex items-center gap-3">
                    <Search className="w-5 h-5" /> Who is this for?
                  </h3>
                  <div className="space-y-4">
                    {idealFor.map((ideal, idx) => (
                      <div key={idx} className="flex items-center gap-4 group">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent/40 group-hover:bg-accent transition-colors shrink-0" />
                        <p className="text-lg font-medium text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">
                          {ideal}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: What To Expect */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5 p-10 rounded-[3rem] border-2 border-border/40 dark:border-white/10 bg-muted/10 dark:bg-white/[0.02] backdrop-blur-sm relative overflow-hidden flex flex-col justify-center"
            >
              <div className="absolute top-[-5%] right-[-15%] md:right-[-10%] p-6 opacity-[0.05] dark:opacity-[0.04] pointer-events-none">
                <Droplets className="w-40 h-40 -rotate-12 text-accent" />
              </div>

              <h3 className="text-xs font-black uppercase tracking-[0.4em] text-accent mb-8 flex items-center gap-3">
                <Check className="w-5 h-5" /> What To Expect
              </h3>

              <ul className="space-y-6">
                {[
                  "No scratch wash techniques",
                  "Ph balanced chemicals only",
                  "Deep reaching steam cleaning",
                  "Meticulous attention to detail"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 group">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-accent" strokeWidth={3} />
                    </div>
                    <span className="font-bold text-lg text-black dark:text-white group-hover:text-accent transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 md:py-20 w-full border-t border-border/40">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col items-start md:items-center text-left md:text-center mb-8 md:mb-16">
            <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2">Process</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-black dark:text-white uppercase">Simple <span className="text-accent italic">Detailing</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {detailingSteps.map((step, index) => (
              <div key={index} className="group relative p-10 rounded-[2.5rem] border-2 border-border/60 bg-muted/10 dark:bg-white/[0.03] hover:border-accent transition-all duration-500 overflow-hidden">
                <span className="absolute -right-4 -bottom-4 text-9xl font-black text-black/[0.03] dark:text-white/[0.03] group-hover:text-accent/10 transition-colors leading-none select-none pointer-events-none">
                  {index + 1}
                </span>

                <div className="relative z-10 flex flex-col gap-8">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500">
                    <step.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-black text-xl uppercase tracking-tighter mb-3 text-black dark:text-white group-hover:text-accent transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground leading-relaxed group-hover:text-muted-foreground transition-colors">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Issues (Problem/Solution) */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col mb-8 md:mb-16 justify-center items-start md:items-center">
            <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2">Comparison</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-black dark:text-white uppercase">
              Basic Wash vs <span className="text-accent italic">Detailing</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* The Old Way */}
            <div className="p-8 md:p-12 rounded-[2.5rem] bg-red-500/5 border-2 border-red-500/10 dark:border-red-500/20">
              <h3 className="text-xl font-black uppercase text-red-700 dark:text-red-400 mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-sm">✕</span>
                Gas Station Wash
              </h3>
              <ul className="space-y-4">
                {[
                  "Brushes that cause tiny scratches",
                  "Leftover dirt in tight crevices",
                  "Streaky windows and water spots",
                  "Zero protection for your interior"
                ].map((issue, i) => (
                  <li key={i} className="flex items-start gap-4 text-muted-foreground">
                    <ArrowRight className="w-5 h-5 text-red-700 dark:text-red-400/50 mt-1 shrink-0" />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* The New Way */}
            <div className="p-8 md:p-12 rounded-[2.5rem] bg-accent/5 border-2 border-accent/20">
              <h3 className="text-xl font-black uppercase text-accent mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-sm">✓</span>
                Capital Motor Cars
              </h3>
              <ul className="space-y-4">
                {[
                  "Hand wash multi bucket safety",
                  "Surgical interior deep cleaning",
                  "Paint correction and protection",
                  "Preserves factory finish and value"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-4 text-foreground font-medium">
                    <Check className="w-5 h-5 text-accent mt-1 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-20 border-t border-border/40">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col mb-8 md:mb-16 justify-center items-start md:items-center">
            <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2">Support</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-black dark:text-white uppercase">
              Detailing <span className="text-accent italic">FAQ</span>
            </h2>
          </div>
          <div className="max-w-7xl mx-auto glass-card-theme p-4 md:p-8 mt-12 rounded-[2rem]">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b-border/40 last:border-0">
                  <AccordionTrigger className="text-left text-lg font-bold hover:text-accent transition-colors py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA / Contact Form */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col mb-8 justify-start items-start md:items-center">
            <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2">Get Started</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-black dark:text-white uppercase">
              Book Your <span className="text-accent italic">Detail</span>
            </h2>
            <div className="mt-10 w-full">
              <p className="text-muted-foreground mb-4 text-lg max-w-lg mx-auto">
                Give your car the treatment it deserves. Professional quality, guaranteed.
              </p>
            </div>
            <div className="w-full max-w-2xl mx-auto">
              <div className="glass-card-theme form-card-theme p-4 sm:p-6 md:p-8 rounded-[2.5rem]">
                <ContactForm
                  source="service"
                  serviceTitle="Full Auto Detail"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceSEOBlock 
        title="Premium Auto Detailing Without Leaving Home"
        paragraphs={[
          "Your time is valuable. Instead of wasting a Saturday morning sitting in a detailing shop waiting room, Capital Motor Cars brings premium detailing services directly to your driveway.",
          "Our mobile detailing units are fully equipped with power and water. Whether you need a quick interior refresh before a road trip or a full paint correction and ceramic coating, our certified technicians deliver showroom-quality results on your schedule."
        ]}
        bullets={[
          "100% Mobile: We come to your home or office",
          "Eco-friendly, premium products used",
          "Specialists in lease-return preparation",
          "Flexible scheduling"
        ]}
        imageSrc="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Mobile auto detailing service"
        testimonialQuote="They detailed my car right in my driveway while I worked from home. The interior looks better than the day I bought it."
      />

      <CountyHubs />

      <RelatedServices excludeId="detailing" />
    </Layout>
  );
}
