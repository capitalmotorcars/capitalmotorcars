import { lazy, Suspense } from 'react';
import { HeroBackgroundWrapper } from '@/components/hero/HeroBackgroundWrapper';
import { HeroSection } from '@/components/hero/HeroSection';
import { JsonLd, createFaqSchema, createSiteNavigationSchema } from '@/components/JsonLd';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { SectionDividerCreative } from '@/components/ui/SectionDividerCreative';

const FAQSection = lazy(() => import('@/components/home/FAQSection').then(m => ({ default: m.FAQSection })));
const FinalCTASection = lazy(() => import('@/components/home/FinalCTASection').then(m => ({ default: m.FinalCTASection })));
const HowItWorksSection = lazy(() => import('@/components/home/HowItWorksSection').then(m => ({ default: m.HowItWorksSection })));
const LeaseDealsSection = lazy(() => import('@/components/home/LeaseDealsSection').then(m => ({ default: m.LeaseDealsSection })));
const PeopleSection = lazy(() => import('@/components/home/PeopleSection').then(m => ({ default: m.PeopleSection })));
const ScrollTriggeredQuizDialog = lazy(() => import('@/components/home/ScrollTriggeredQuizDialog').then(m => ({ default: m.ScrollTriggeredQuizDialog })));
const SecurityTrustStrip = lazy(() => import('@/components/home/SecurityTrustStrip').then(m => ({ default: m.SecurityTrustStrip })));
const TestimonialsSection = lazy(() => import('@/components/home/TestimonialsSection').then(m => ({ default: m.TestimonialsSection })));
const VehicleTypesCarousel = lazy(() => import('@/components/home/VehicleTypesCarousel').then(m => ({ default: m.VehicleTypesCarousel })));
const WhatWeDoSection = lazy(() => import('@/components/home/WhatWeDoSection').then(m => ({ default: m.WhatWeDoSection })));
const WhyUsAndExperienceSection = lazy(() => import('@/components/home/WhyUsAndExperienceSection').then(m => ({ default: m.WhyUsAndExperienceSection })));


const homepageFaqSchema = createFaqSchema([
  {
    question: 'What does a car leasing broker do in New Jersey?',
    answer: 'A car leasing broker compares dealer offers, negotiates lease terms, and helps you secure the right vehicle without spending hours visiting multiple dealerships in New Jersey.',
  },
  {
    question: 'Can a broker help me get a better lease deal in NJ?',
    answer: 'Yes. A broker can often uncover more competitive pricing, manufacturer programs, and dealer inventory options that are difficult to find on your own.',
  },
  {
    question: 'Do I need to visit a dealership if I use Capital Motor Cars?',
    answer: 'In many cases, no. Capital Motor Cars handles the search, negotiation, paperwork coordination, and delivery process so you can avoid the usual dealership experience.',
  },
  {
    question: 'Does Capital Motor Cars work with New Jersey and New York drivers?',
    answer: 'Yes. Capital Motor Cars helps drivers across New Jersey and New York with leasing, trade-ins, and lease return support.',
  },
  {
    question: 'Can a broker help with zero-down lease options in NJ?',
    answer: 'Yes. Capital Motor Cars can explain available zero-down or low-drive-off options, review lender requirements, and help match you with lease structures that fit your budget.',
  },
]);

const primaryNavigationSchema = createSiteNavigationSchema([
  { name: 'Car Lease Deals NJ', url: 'https://www.capitalmotorcars.com/car-lease-deals-new-jersey' },
  { name: 'Auto Leasing New Jersey', url: 'https://www.capitalmotorcars.com/auto-leasing-new-jersey' },
  { name: 'Car Brands', url: 'https://www.capitalmotorcars.com/brands' },
  { name: 'Lease Calculator', url: 'https://www.capitalmotorcars.com/lease-calculator' },
  { name: 'Trade-In Value', url: 'https://www.capitalmotorcars.com/trade-in-value' },
  { name: 'Blog', url: 'https://www.capitalmotorcars.com/blog' },
  { name: 'About Us', url: 'https://www.capitalmotorcars.com/about' },
  { name: 'Contact & Locations', url: 'https://www.capitalmotorcars.com/contact' },
]);

export default function HomePage() {
  return (
    <Layout>
      <SEO
        title="Car Leasing & Auto Broker NJ | Capital Motor Cars | $0 Down Deals"
        description="Top-rated New Jersey auto broker and car leasing concierge. 5.0 stars across 780+ verified Google reviews. Wholesale lease deals, $0 down options, and doorstep delivery across NJ & NY."
        seoKeywords={['car leasing NJ', 'auto broker NJ', 'auto leasing New Jersey', 'car lease deals NJ', 'best car lease deals NJ', 'zero down car lease', 'Capital Motor Cars']}
        ogImage="https://www.capitalmotorcars.com/og/hero-bg.jpg"
        canonicalPath="/"
      />
      <JsonLd data={[homepageFaqSchema, ...primaryNavigationSchema]} />
      <HeroBackgroundWrapper>
        <HeroSection />
      </HeroBackgroundWrapper>

      <Suspense fallback={null}>
        <ScrollTriggeredQuizDialog />
        <LeaseDealsSection />
        <SectionDividerCreative variant="dot" />
        <HowItWorksSection transparentBackground />

        <SectionDividerCreative variant="dot" />
        <VehicleTypesCarousel title="Discover The Car Of Your Dreams" />

        <SectionDividerCreative variant="dot" />
        <PeopleSection homePageOnly={true} padding="px-4 sm:px-6 lg:px-8 py-10 md:py-16" />

        <SectionDividerCreative variant="dot" />
        <WhatWeDoSection />

        <SectionDividerCreative variant="dot" />
        <WhyUsAndExperienceSection />

        <SectionDividerCreative variant="dot" />
        <FinalCTASection />

        <SectionDividerCreative variant="dot" />
        <TestimonialsSection />
        <SectionDividerCreative variant="dot" />
        <FAQSection />

        <SecurityTrustStrip />
      </Suspense>
    </Layout>
  );
}
