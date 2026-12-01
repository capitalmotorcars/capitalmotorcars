import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { JsonLd, createFaqSchema } from '@/components/JsonLd';
import { getCityData } from '@/data/cityData';
import { Phone, ArrowRight, CheckCircle2, Star, ShieldCheck, Truck } from 'lucide-react';

export interface HubConfig {
  path: string;
  title: string;
  seoTitle: string;
  description: string;
  h1: string;
  intro: string;
  highlights: { title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
  relatedLinks: { label: string; href: string }[];
}

export const HUB_CONFIGS: Record<string, HubConfig> = {
  'reviews': {
    path: '/reviews',
    title: 'Capital Motor Cars Reviews',
    seoTitle: 'Capital Motor Cars Reviews | 5.0 Stars Across 780+ Google Reviews',
    description: 'Read verified Capital Motor Cars client reviews across NJ & NY. 5.0-star rating across 780+ Google reviews for transparent $0 down leasing and doorstep delivery.',
    h1: 'Capital Motor Cars Reviews (5.0 Stars | 780+ Verified Clients)',
    intro: 'For over 30 years, New Jersey, New York, Pennsylvania, and Connecticut drivers have trusted Christopher Amico and the Capital Motor Cars concierge team to replace stressful showroom visits with wholesale fleet pricing and 24-hour doorstep delivery.',
    highlights: [
      { title: '5.0-Star Google Rating', desc: 'Over 780 verified 5.0-star Google Reviews from Tri-State lessees praising transparent quotes and zero hidden fees.' },
      { title: 'On-Time Driveway Delivery', desc: 'Clients consistently highlight fast 24 to 48-hour delivery directly to homes and offices across NJ, NY, PA, and CT.' },
      { title: 'Zero Dealership Games', desc: 'Itemized MSRP, negotiated selling price, captive buy-rate money factor, and exact drive-off numbers disclosed upfront.' }
    ],
    faqs: [
      { question: 'Why is Capital Motor Cars rated 5.0 stars across 780+ reviews?', answer: 'We disclose every lease figure line-by-line, quote true captive bank buy-rates without markup, and deliver vehicles directly to your driveway.' },
      { question: 'Do clients pay extra broker fees?', answer: 'Our transparent wholesale pricing structure is disclosed upfront and consistently beats retail dealership out-the-door quotes.' }
    ],
    relatedLinks: [
      { label: 'Explore December 2026 Lease Deals', href: '/car-lease-deals-new-jersey' },
      { label: 'How Our Concierge Works', href: '/how-it-works' },
      { label: 'Schedule a Call', href: '/contact' }
    ]
  },
  'business-leasing': {
    path: '/business-leasing',
    title: 'Business & Commercial Fleet Leasing',
    seoTitle: 'Business & Commercial Car Leasing NJ & NY | LLC & EIN Fleet Deals',
    description: 'Lease cars, SUVs, and commercial pickup trucks under your LLC, S-Corp, or EIN in NJ & NY. Maximize Section 179 tax benefits with $0 down wholesale fleet terms.',
    h1: 'Business & Commercial Fleet Leasing in NJ & NY',
    intro: 'Capital Motor Cars structures corporate EIN and small-business vehicle leases for LLCs, S-Corps, medical practices, contractors, and executive fleets across New Jersey, New York, Pennsylvania, and Connecticut.',
    highlights: [
      { title: 'Corporate EIN Approvals', desc: 'Lease executive sedans, luxury SUVs, and commercial trucks under your business entity to preserve personal credit capacity.' },
      { title: 'Section 179 & Tax Write-Offs', desc: 'Capture business operating expense deductions and heavy GVWR commercial incentives without tying up working capital.' },
      { title: 'Custom High-Mileage Tiers', desc: 'Structure 15,000, 20,000, or 25,000+ annual mile allowances tailored to real field and sales routes.' }
    ],
    faqs: [
      { question: 'Can I lease a car or truck under my LLC or EIN?', answer: 'Yes. We structure corporate EIN leases for established LLCs, S-Corps, and sole proprietors with minimal documentation.' },
      { question: 'Which commercial vehicles qualify for heavy-SUV or truck tax advantages?', answer: 'Full-size pickup trucks (F-150, Ram 1500, Silverado) and SUVs over 6,000 lbs GVWR are popular commercial fleet choices.' }
    ],
    relatedLinks: [
      { label: 'Commercial Pickup Truck Guide', href: '/pickup-truck-commercial-leasing-guide-nj' },
      { label: 'Truck Lease Deals NJ', href: '/truck-lease-deals' },
      { label: 'Request Corporate Fleet Quote', href: '/contact' }
    ]
  },
  'how-it-works': {
    path: '/how-it-works',
    title: 'How Car Leasing With a Broker Works',
    seoTitle: 'How It Works | Lease a Car Online With 24-Hr Delivery | Capital Motor Cars',
    description: 'See how Capital Motor Cars delivers wholesale car leases in 4 simple steps. Skip the dealership showroom and get 24-hour doorstep delivery across NJ & NY.',
    h1: 'How It Works: 4 Steps to Your New Lease Without the Dealership',
    intro: 'Leasing through Capital Motor Cars eliminates hours of showroom negotiation. Tell us what you want to drive, review your itemized wholesale quote, complete fast online approval, and receive doorstep delivery.',
    highlights: [
      { title: '1. Choose Your Vehicle & Specs', desc: 'Select any make, model, trim, and mileage tier across 37 automotive brands.' },
      { title: '2. Review Itemized Wholesale Quote', desc: 'Receive a transparent breakdown showing MSRP, fleet discount, factory rebates, and captive buy-rate.' },
      { title: '3. Fast Remote Approval & Delivery', desc: 'Complete credit and insurance verification online and receive 24 to 48-hour delivery to your home or office.' }
    ],
    faqs: [
      { question: 'How long does the entire process take?', answer: 'Most Tier 1 approvals return in 15 to 60 minutes, with in-stock NJ and NY vehicles delivered within 24 to 48 hours.' },
      { question: 'Can I trade in my current leased vehicle?', answer: 'Yes. We appraise your current lease for positive equity and handle payoff and turn-in logistics for you.' }
    ],
    relatedLinks: [
      { label: 'Browse All 37 Brands', href: '/brands' },
      { label: 'Car Lease Calculator', href: '/lease-calculator' },
      { label: 'Start Online Pre-Approval', href: '/credit-application' }
    ]
  },
  'faq': {
    path: '/faq',
    title: 'Car Leasing FAQs',
    seoTitle: 'Car Leasing FAQs NJ & NY | Money Factor, $0 Down & Buyouts | Capital Motor Cars',
    description: 'Answers to the most common car leasing questions in NJ & NY: $0 down leases, credit score tiers, money factors, MSDs, NJ 6.625% tax, and early lease exits.',
    h1: 'Frequently Asked Questions About Car Leasing in NJ & NY',
    intro: 'Everything New Jersey and New York drivers need to know about wholesale auto brokerage, $0 down lease structures, captive lender rules, and lease-end equity.',
    highlights: [
      { title: 'Transparent Lease Math', desc: 'Understand residual values, money factors (x 2,400 = APR), and NJ 6.625% payment-stream sales tax.' },
      { title: '$0 Down & Sign-and-Drive', desc: 'Learn the difference between $0 capitalized cost reduction and rolling all inception fees into your monthly payment.' },
      { title: 'Early Exit & Equity Options', desc: 'Discover how to capture positive equity on your current lease before maturity.' }
    ],
    faqs: [
      { question: 'What credit score do I need to lease a car in 2026?', answer: 'Tier 1 captive rates typically require a 700+ FICO Auto Score, though Tier 2 and Tier 3 options as well as international Expat programs are available.' },
      { question: 'What does $0 down actually mean on a car lease?', answer: 'True $0 down means zero capitalized cost reduction; only standard inception fees (first month, bank acquisition, DMV, and tax) apply unless rolled into a Sign & Drive lease.' },
      { question: 'How does NJ sales tax work on a lease?', answer: 'New Jersey charges 6.625% sales tax only on your total lease payment stream rather than the full vehicle MSRP.' },
      { question: 'Can I return or trade in my leased car early?', answer: 'Yes. Capital Motor Cars appraises your lease payoff against live wholesale market value to help you exit early or roll positive equity into a new lease.' }
    ],
    relatedLinks: [
      { label: '2026 Credit Score Guide', href: '/what-credit-score-is-needed-to-lease-a-car-2026' },
      { label: 'Money Factor Conversion Guide', href: '/what-is-a-good-car-lease-money-factor-2026' },
      { label: 'Contact a Concierge', href: '/contact' }
    ]
  },
  'hybrid-car-lease-deals': {
    path: '/hybrid-car-lease-deals',
    title: 'Hybrid & PHEV Lease Deals NJ & NY',
    seoTitle: 'Best Hybrid & Plug-In Hybrid Lease Deals NJ & NY (December 2026) | $0 Down',
    description: 'Compare December 2026 Hybrid and PHEV lease deals in NJ & NY. Wholesale pricing on Toyota RAV4 Prime, Lexus TX 500h, Mazda CX-70 PHEV, and Honda Accord Hybrid.',
    h1: 'Hybrid & Plug-In Hybrid (PHEV) Lease Deals in NJ & NY',
    intro: 'Maximize fuel economy without range anxiety. Capital Motor Cars secures wholesale December 2026 lease specials on top-rated hybrid SUVs, sedans, and plug-in hybrids with $0 down options.',
    highlights: [
      { title: 'Strong Hybrid Residuals', desc: 'Hybrid powertrains hold exceptional 36-month ALG residual values, keeping monthly lease depreciation low.' },
      { title: 'PHEV Lease Credits', desc: 'Eligible plug-in hybrids qualify for manufacturer commercial lease cash passed directly into your cap cost reduction.' },
      { title: 'Top Requested Models', desc: 'Lexus RX 350h, Lexus TX 500h, Toyota Grand Highlander Hybrid, Mazda CX-70 PHEV, and Honda CR-V Hybrid.' }
    ],
    faqs: [
      { question: 'Do plug-in hybrids qualify for lease incentives in NJ?', answer: 'Yes. Many PHEV models carry captive manufacturer lease bonus cash that lowers your effective lease cost.' },
      { question: 'Are hybrid leases available with $0 down?', answer: 'Yes. Every hybrid and PHEV lease can be structured with $0 capitalized cost reduction.' }
    ],
    relatedLinks: [
      { label: 'Lexus TX 500h Lease', href: '/vehicles/lexus-tx-500h' },
      { label: 'Mazda CX-70 PHEV Lease', href: '/vehicles/mazda-cx-70-phev' },
      { label: 'EV Lease Deals NJ', href: '/ev-lease-deals' }
    ]
  },
  'sedan-lease-deals': {
    path: '/sedan-lease-deals',
    title: 'Sedan Lease Deals NJ & NY',
    seoTitle: 'Best Sedan Lease Deals NJ & NY (December 2026) | $0 Down Specials',
    description: 'Explore December 2026 sedan lease deals in NJ & NY. Wholesale pricing on BMW 330i, Mercedes C 300, E 350, Audi A4, Honda Accord, and Acura Integra.',
    h1: 'Sedan Lease Deals & December 2026 Specials in NJ & NY',
    intro: 'From agile daily commuters to executive German sports sedans, Capital Motor Cars negotiates wholesale fleet lease terms on top 2026 and 2027 sedans with doorstep delivery.',
    highlights: [
      { title: 'Executive Luxury Sedans', desc: 'BMW 330i, Mercedes-Benz C 300 & E 350, Audi A4, and Lexus ES 350 with loyalty and conquest rebates.' },
      { title: 'High-Value Commuters', desc: 'Honda Accord Hybrid, Acura Integra, and Toyota Camry with strong residual values and low drive-offs.' },
      { title: 'True $0 Down Terms', desc: 'Keep your cash upfront and lock in 24 or 36-month terms delivered straight to your driveway.' }
    ],
    faqs: [
      { question: 'Which luxury sedan has the best lease incentives right now?', answer: 'The BMW 330i, Mercedes-Benz C 300, and Audi A4 consistently offer strong year-end loyalty cash and subvented money factors.' }
    ],
    relatedLinks: [
      { label: 'BMW 330i Lease', href: '/vehicles/bmw-330i' },
      { label: 'Mercedes C 300 Lease', href: '/vehicles/mercedes-benz-c-300' },
      { label: 'Audi A4 Lease', href: '/vehicles/audi-a4' }
    ]
  },
  'crossover-lease-deals': {
    path: '/crossover-lease-deals',
    title: 'Crossover Lease Deals NJ & NY',
    seoTitle: 'Best Crossover Lease Deals NJ & NY (December 2026) | AWD $0 Down',
    description: 'Compare December 2026 AWD crossover lease deals in NJ & NY. Wholesale fleet pricing on Audi Q5, BMW X3, Lexus NX 350, Genesis GV70, Honda CR-V, and Toyota RAV4.',
    h1: 'Compact & Midsize Crossover Lease Deals in NJ & NY',
    intro: 'All-wheel-drive crossovers are New Jersey and New York’s most popular lease segment. Secure wholesale December 2026 terms on compact luxury and family crossovers.',
    highlights: [
      { title: 'Luxury Crossovers', desc: 'BMW X3, Audi Q5, Lexus NX 350, Porsche Macan, and Genesis GV70 with AWD confidence.' },
      { title: 'Mainstream AWD Favorites', desc: 'Honda CR-V, Toyota RAV4, and Mazda CX-50 with top safety ratings and low lease depreciation.' },
      { title: '24-Hour Doorstep Delivery', desc: 'Skip crowded dealerships and have your crossover delivered anywhere in the Tri-State area.' }
    ],
    faqs: [
      { question: 'Are AWD crossovers available with $0 down?', answer: 'Yes. All compact and midsize crossovers can be structured with $0 down or Sign & Drive.' }
    ],
    relatedLinks: [
      { label: 'BMW X3 Lease', href: '/vehicles/bmw-x3' },
      { label: 'Audi Q5 Lease', href: '/vehicles/audi-q5' },
      { label: 'Genesis GV70 Lease', href: '/vehicles/genesis-gv70' }
    ]
  },
  'coupe-lease-deals': {
    path: '/coupe-lease-deals',
    title: 'Coupe Lease Deals NJ & NY',
    seoTitle: 'Luxury & Sport Coupe Lease Deals NJ & NY (December 2026) | Capital Motor Cars',
    description: 'Lease luxury and performance coupes in NJ & NY with Capital Motor Cars. Wholesale broker terms on BMW, Mercedes-Benz CLE, Audi, and Porsche models.',
    h1: 'Luxury & Performance Coupe Lease Deals in NJ & NY',
    intro: 'Drive two-door performance with full factory warranty coverage and zero multi-year depreciation risk. Capital Motor Cars sources sought-after luxury coupes across our Tri-State dealer network.',
    highlights: [
      { title: 'Performance Allocations', desc: 'Access hard-to-find trims from BMW, Mercedes-Benz, Audi, Lexus, and Porsche.' },
      { title: 'Protection Against Depreciation', desc: 'Leasing shields you from steep 3-year resale drops on specialty two-door models.' },
      { title: 'Factory Custom Orders', desc: 'Build your exact exterior color, interior leather, and performance package.' }
    ],
    faqs: [
      { question: 'Can I custom-order a luxury coupe lease?', answer: 'Yes. Our concierge desk secures factory build slots and locks eligible captive incentives.' }
    ],
    relatedLinks: [
      { label: 'BMW Lease Deals', href: '/brand/bmw' },
      { label: 'Mercedes-Benz Lease Deals', href: '/brand/mercedes-benz' },
      { label: 'Porsche Lease Deals', href: '/brand/porsche' }
    ]
  },
  'convertible-lease-deals': {
    path: '/convertible-lease-deals',
    title: 'Convertible Lease Deals NJ & NY',
    seoTitle: 'Convertible Lease Deals NJ & NY (December 2026) | Luxury Cabriolet Specials',
    description: 'Explore December 2026 convertible and cabriolet lease deals in NJ & NY. Wholesale broker pricing on BMW, Mercedes-Benz, Porsche, and MINI convertibles.',
    h1: 'Convertible & Cabriolet Lease Deals in NJ & NY',
    intro: 'Enjoy open-air driving without long-term ownership commitments. Capital Motor Cars negotiates wholesale lease terms on luxury cabriolets and sports convertibles across NJ and NY.',
    highlights: [
      { title: 'Off-Season Winter Pricing', desc: 'December year-end inventory offers some of the strongest convertible lease incentives of the year.' },
      { title: 'Top Luxury Cabriolets', desc: 'Mercedes-Benz CLE & SL, BMW 4 Series, Porsche 911 Cabriolet, and MINI Convertible.' },
      { title: 'Enclosed or Doorstep Delivery', desc: 'Delivered safely straight to your home or garage anywhere in the Tri-State area.' }
    ],
    faqs: [
      { question: 'Is December a good time to lease a convertible in NJ?', answer: 'Yes. Year-end dealer quotas in December often create stronger discounts on convertibles than spring.' }
    ],
    relatedLinks: [
      { label: 'Porsche Lease Deals', href: '/brand/porsche' },
      { label: 'Mercedes-Benz Lease Deals', href: '/brand/mercedes-benz' },
      { label: 'Request a Custom Quote', href: '/contact' }
    ]
  },
  'sports-car-lease-deals': {
    path: '/sports-car-lease-deals',
    title: 'Sports Car Lease Deals NJ & NY',
    seoTitle: 'Best Sports Car Lease Deals NJ & NY (December 2026) | Capital Motor Cars',
    description: 'Lease high-performance sports cars in NJ & NY with Capital Motor Cars. Wholesale broker access on Porsche, BMW M, Mercedes-AMG, Audi RS, and Corvette.',
    h1: 'Sports Car & Performance Lease Deals in NJ & NY',
    intro: 'Experience flagship performance with captive warranty protection and flexible 24 to 36-month terms. Capital Motor Cars sources rare performance allocations with zero retail markup.',
    highlights: [
      { title: 'Performance Lineups', desc: 'Porsche 911 & Taycan, BMW M models, Mercedes-AMG, Audi S/RS, and Chevrolet Corvette.' },
      { title: 'Multiple Security Deposits (MSDs)', desc: 'Reduce effective interest rates significantly on eligible luxury captive programs.' },
      { title: 'White-Glove Concierge', desc: 'Dedicated specialist handling from allocation tracking to driveway delivery.' }
    ],
    faqs: [
      { question: 'Can I lease a high-performance AMG or M model through a broker?', answer: 'Yes. Capital Motor Cars sources AMG, BMW M, Audi RS, and Porsche allocations across our Tri-State dealer network.' }
    ],
    relatedLinks: [
      { label: 'Porsche Lease Deals', href: '/brand/porsche' },
      { label: 'BMW Lease Deals', href: '/brand/bmw' },
      { label: 'Schedule a Call', href: '/contact' }
    ]
  }
};

function buildCityHubConfig(hubKey: string): HubConfig | null {
  if (!hubKey.startsWith('car-leasing-')) return null;
  const rawSlug = hubKey.replace(/^car-leasing-/, '');
  const city = getCityData(rawSlug);
  if (!city) return null;
  const label = rawSlug.replace(/-(ny|ct|pa)$/, '').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return {
    path: `/${hubKey}`,
    title: `Car Leasing in ${label}`,
    seoTitle: `Car Leasing in ${label} (${city.county}) | $0 Down | Capital Motor Cars`,
    description: `${city.intro.slice(0, 145)}`,
    h1: `Car Leasing & Auto Broker Concierge in ${label}`,
    intro: city.intro,
    highlights: [
      { title: 'Local Commute & Fleet Fit', desc: city.driveContext },
      { title: `${city.county} Tax & Delivery`, desc: city.marketNote },
      { title: 'Surrounding Delivery Areas', desc: `Complimentary 24-hour doorstep delivery across ${city.nearbyCities.join(', ')} and nearby communities.` }
    ],
    faqs: [
      { question: `Do you deliver leased cars directly to ${label}?`, answer: `Yes. Capital Motor Cars handles registration, insurance verification, and complimentary doorstep delivery across ${city.county}.` },
      { question: `Can I lease with $0 down in ${label}?`, answer: `Yes. Every make and model can be structured with $0 capitalized cost reduction or Sign & Drive terms.` }
    ],
    relatedLinks: [
      { label: 'December 2026 Lease Deals', href: '/car-lease-deals-new-jersey' },
      { label: 'Browse All 37 Brands', href: '/brands' },
      { label: 'Schedule a Call', href: '/contact' }
    ]
  };
}

export default function HubLandingPage({ hubKey }: { hubKey: string }) {
  const cfg = HUB_CONFIGS[hubKey] || buildCityHubConfig(hubKey) || HUB_CONFIGS['faq'];

  return (
    <Layout>
      <SEO
        title={cfg.seoTitle}
        description={cfg.description}
        canonicalPath={cfg.path}
      />
      <JsonLd data={[createFaqSchema(cfg.faqs)]} />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider mb-4">
            <Star className="w-3.5 h-3.5" /> Capital Motor Cars NJ &amp; NY
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4">{cfg.h1}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{cfg.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {cfg.highlights.map((h) => (
            <div key={h.title} className="p-6 rounded-2xl border border-border bg-card">
              <CheckCircle2 className="w-6 h-6 text-accent mb-3" />
              <h2 className="text-lg font-bold mb-2">{h.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-6 md:p-8 rounded-2xl border border-border bg-card mb-12">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-5">
            {cfg.faqs.map((f) => (
              <div key={f.question} className="border-b border-border/60 pb-4 last:border-0 last:pb-0">
                <h3 className="font-semibold text-foreground mb-1.5">{f.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-accent/5 border border-accent/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-accent" /> Ready for Your Itemized December 2026 Quote?
            </h2>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <Truck className="w-4 h-4 text-accent" /> Free 24-hour doorstep delivery across NJ, NY, PA, and CT.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm">
              Request Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+12015095555" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border font-bold text-sm">
              <Phone className="w-4 h-4 text-accent" /> (201) 509-5555
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {cfg.relatedLinks.map((l) => (
            <Link key={l.href} to={l.href} className="px-4 py-2 rounded-lg border border-border bg-card text-sm font-semibold hover:border-accent">
              {l.label} &rarr;
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
