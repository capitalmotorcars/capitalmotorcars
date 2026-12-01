import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { brandData } from "./brand-data.mjs";

function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function cleanDashes(text) {
  if (!text) return "";
  return String(text)
    .replace(/\u2014/g, ", ")
    .replace(/\u2013/g, " to ")
    .replace(/--/g, ", ");
}

export function loadCityData() {
  try {
    const js = execSync("npx esbuild src/data/cityData.ts --format=cjs", { maxBuffer: 10 * 1024 * 1024 }).toString();
    const mod = { exports: {} };
    const fn = new Function("module", "exports", js);
    fn(mod, mod.exports);
    return mod.exports.CITY_DATA || {};
  } catch (e) {
    console.warn("Could not load cityData.ts:", e.message);
    return {};
  }
}

export async function loadVehicleTypes(rootDir) {
  try {
    const envPath = path.join(rootDir, ".env");
    if (!fs.existsSync(envPath)) return new Map();
    const env = fs.readFileSync(envPath, "utf8");
    const url = env.match(/VITE_SUPABASE_URL=(.*)/)?.[1]?.trim().replace(/^["']|["']$/g, "");
    const key = (env.match(/VITE_SUPABASE_ANON_KEY=(.*)/)?.[1] || env.match(/SUPABASE_SERVICE_ROLE_KEY=(.*)/)?.[1])?.trim().replace(/^["']|["']$/g, "");
    if (!url || !key) return new Map();
    const res = await fetch(`${url}/rest/v1/vehicle_types?select=slug,name,body_style,description,highlights,popular_brands,fuel_types,drivetrain,passenger_capacity&limit=200`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000)
    });
    const rows = await res.json();
    const map = new Map();
    if (Array.isArray(rows)) {
      for (const r of rows) {
        if (r && r.slug) map.set(r.slug, r);
      }
    }
    console.log(`Loaded ${map.size} vehicle_types from Supabase for prerender.`);
    return map;
  } catch (e) {
    console.warn("Could not load vehicle_types from Supabase:", e.message);
    return new Map();
  }
}

const BRAND_SLUG_TO_NAME = {
  "acura": "Acura",
  "alfa-romeo": "Alfa Romeo",
  "aston-martin": "Aston Martin",
  "audi": "Audi",
  "bentley": "Bentley",
  "bmw": "BMW",
  "buick": "Buick",
  "cadillac": "Cadillac",
  "chevrolet": "Chevrolet",
  "chrysler": "Chrysler",
  "dodge": "Dodge",
  "ferrari": "Ferrari",
  "fiat": "Fiat",
  "ford": "Ford",
  "genesis": "Genesis",
  "gmc": "GMC",
  "honda": "Honda",
  "hyundai": "Hyundai",
  "infiniti": "INFINITI",
  "jaguar": "Jaguar",
  "jeep": "Jeep",
  "kia": "Kia",
  "land-rover": "Land Rover",
  "lexus": "Lexus",
  "lincoln": "Lincoln",
  "lucid": "Lucid",
  "maserati": "Maserati",
  "mazda": "Mazda",
  "mercedes-benz": "Mercedes-Benz",
  "mini": "MINI",
  "mitsubishi": "Mitsubishi",
  "nissan": "Nissan",
  "polestar": "Polestar",
  "porsche": "Porsche",
  "ram": "Ram",
  "rivian": "Rivian",
  "rolls-royce": "Rolls-Royce",
  "subaru": "Subaru",
  "toyota": "Toyota",
  "volkswagen": "Volkswagen",
  "volvo": "Volvo"
};

export function resolveBrandFromSlug(slug) {
  const clean = (slug || "").toLowerCase().replace(/^brand\//, "");
  if (BRAND_SLUG_TO_NAME[clean]) return BRAND_SLUG_TO_NAME[clean];
  return clean.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function getBrandEntry(brandName) {
  if (brandData[brandName]) return brandData[brandName];
  const lower = brandName.toLowerCase();
  for (const [k, v] of Object.entries(brandData)) {
    if (k.toLowerCase() === lower) return v;
  }
  return null;
}

export function buildHomepageContent({ sitemapUrls, vehicleMap, allBlogList }) {
  const brandUrls = sitemapUrls.filter(u => u.startsWith("brand/"));
  const vehicleUrls = sitemapUrls.filter(u => u.startsWith("vehicles/"));
  const localHubUrls = sitemapUrls.filter(u => u.startsWith("car-leasing-"));
  const topGuides = allBlogList
    .filter(b => b && b.slug && !/wheel-squeak|ignition|skidding|bent-rim|maintenance-costs|reliability|headlight|zodiac|movie-cars/i.test(b.slug))
    .slice(0, 16);

  const title = "Car Leasing & Auto Broker NJ & NY | December 2026 $0 Down Deals | Capital Motor Cars";
  const description = "New Jersey and New York's top-rated auto broker (5.0 stars, 780+ Google reviews). Wholesale December 2026 lease deals across 37 brands with $0 down options and free doorstep delivery.";

  const faqs = [
    {
      q: "How does leasing through Capital Motor Cars work compared to a dealership?",
      a: "As an independent auto broker with over 30 years of industry experience, Capital Motor Cars negotiates directly with authorized dealer fleet departments and captive banks. We eliminate showroom markups, quote true buy-rate money factors, handle all paperwork digitally, and deliver your vehicle straight to your home or office in NJ, NY, PA, or CT."
    },
    {
      q: "Can I lease a brand-new car with $0 down in December 2026?",
      a: "Yes. Virtually every vehicle we offer can be structured as a true $0 capitalized cost reduction lease or a Sign & Drive lease where first payment, bank acquisition fee, and state registration are rolled into the monthly payment."
    },
    {
      q: "Do you accept lease trade-ins or help exit an existing lease early?",
      a: "Yes. We appraise your current leased or financed vehicle, capture any positive market equity, and apply it directly toward your next lease or cut you a check, often waiving disposition and wear fees."
    },
    {
      q: "Which states and counties do you deliver to?",
      a: "Headquartered at 251 Morris Ave in Springfield Township, NJ, we offer complimentary doorstep delivery across all of New Jersey (Bergen, Essex, Hudson, Morris, Union, Monmouth, Middlesex, Burlington, Camden), New York (NYC, Long Island, Westchester), Pennsylvania, and Connecticut."
    }
  ];

  const semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <section class="max-w-6xl mx-auto px-4 py-12">
      <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">New Jersey &amp; New York Car Leasing Concierge | December 2026 Deals</h1>
      <p class="text-lg text-muted-foreground leading-relaxed mb-8">Skip the dealership showroom and secure wholesale fleet lease pricing across 37 automotive brands. Backed by over 30 years of industry leadership and a 5.0-star rating across 780+ verified Google reviews, Capital Motor Cars delivers brand-new vehicles directly to your driveway in NJ, NY, PA, and CT with true $0 down options.</p>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div class="p-6 rounded-2xl border border-accent/20 bg-card">
          <h2 class="text-xl font-bold mb-2">Wholesale Fleet Pricing</h2>
          <p class="text-sm text-muted-foreground">Direct access to unadvertised fleet allocations and captive bank buy-rate money factors with zero dealer doc fee games or surprise markups.</p>
        </div>
        <div class="p-6 rounded-2xl border border-accent/20 bg-card">
          <h2 class="text-xl font-bold mb-2">True $0 Down &amp; Sign-and-Drive</h2>
          <p class="text-sm text-muted-foreground">Keep your cash in your pocket. Structure any December 2026 lease with zero capitalized cost reduction or roll all inception fees into your monthly term.</p>
        </div>
        <div class="p-6 rounded-2xl border border-accent/20 bg-card">
          <h2 class="text-xl font-bold mb-2">24-Hour Doorstep Delivery</h2>
          <p class="text-sm text-muted-foreground">Complete credit approval and contract review from home. Our concierge team delivers your new vehicle straight to your home or office.</p>
        </div>
      </div>

      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-black mb-4">Explore December 2026 Lease Specials by Brand</h2>
        <p class="text-muted-foreground mb-6">Compare captive incentives, loyalty rebates, and $0 down lease programs across every major luxury, performance, hybrid, electric, and family brand.</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          ${brandUrls.map(u => {
            const name = resolveBrandFromSlug(u);
            return `<a href="/${u}" class="p-3 rounded-xl border border-border bg-card hover:border-accent text-sm font-semibold text-foreground">${escapeHtml(name)} Lease Deals</a>`;
          }).join("\n          ")}
        </div>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-black mb-4">Popular 2026 &amp; 2027 Vehicles Available to Lease</h2>
        <p class="text-muted-foreground mb-6">Browse our most requested SUVs, executive sedans, electric vehicles, and commercial trucks available for immediate Tri-State delivery.</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          ${vehicleUrls.slice(0, 48).map(u => {
            const slug = u.replace(/^vehicles\//, "");
            const v = vehicleMap.get(slug);
            const label = v ? v.name : slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
            return `<a href="/${u}" class="p-3 rounded-xl border border-border bg-card hover:border-accent text-sm font-medium text-foreground">${escapeHtml(label)} Lease</a>`;
          }).join("\n          ")}
        </div>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-black mb-4">Core Leasing Services &amp; Tools</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <a href="/car-lease-deals-new-jersey" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">Best NJ Car Lease Deals (December 2026) &rarr;</a>
          <a href="/auto-leasing-new-jersey" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">Auto Leasing New Jersey Hub &rarr;</a>
          <a href="/lease-calculator" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">Interactive Car Lease Calculator &rarr;</a>
          <a href="/trade-in" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">Lease Equity &amp; Trade-In Appraisal &rarr;</a>
          <a href="/credit-application" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">Fast Online Lease Pre-Approval &rarr;</a>
          <a href="/services/early-lease-exit" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">Early Lease Exit &amp; Buyout Concierge &rarr;</a>
          <a href="/quiz" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">2-Minute Car Lease Matchmaker Quiz &rarr;</a>
          <a href="/about" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">About Christopher Amico &amp; CMC &rarr;</a>
          <a href="/contact" class="p-4 rounded-xl border border-accent/20 bg-card font-bold text-accent">Schedule a Call with a Broker &rarr;</a>
        </div>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-black mb-4">New Jersey &amp; Tri-State Delivery Locations</h2>
        <p class="text-muted-foreground mb-4">We deliver directly to your home or workplace across Northern, Central, and Southern New Jersey as well as New York City, Long Island, Westchester, PA, and CT.</p>
        <div class="flex flex-wrap gap-2">
          ${localHubUrls.map(u => {
            const label = u.replace(/^car-leasing-/, "").replace(/-nj$/, "").split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
            return `<a href="/${u}" class="px-3 py-1.5 rounded-lg border border-border bg-card text-xs font-semibold">${escapeHtml(label)}, NJ</a>`;
          }).join("\n          ")}
        </div>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-black mb-4">Expert Leasing Guides &amp; Financial Strategies</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${topGuides.map(b => `
            <a href="/${b.slug}" class="p-4 rounded-xl border border-border bg-card hover:border-accent">
              <h3 class="font-bold text-foreground mb-1">${escapeHtml(b.title)}</h3>
              <p class="text-xs text-muted-foreground">${escapeHtml((b.excerpt || b.seo_description || "").slice(0, 140))}</p>
            </a>
          `).join("\n          ")}
        </div>
      </section>

      <section class="p-6 rounded-2xl border border-border bg-card mb-8">
        <h2 class="text-2xl font-black mb-4">Frequently Asked Questions About Auto Brokerage</h2>
        <div class="space-y-4 text-sm text-muted-foreground">
          ${faqs.map(f => `
            <div>
              <h3 class="font-bold text-foreground mb-1">${escapeHtml(f.q)}</h3>
              <p>${escapeHtml(f.a)}</p>
            </div>
          `).join("")}
        </div>
      </section>
    </section>
  </main>
</div>`;

  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoDealer",
        "@id": "https://www.capitalmotorcars.com/#organization",
        "name": "Capital Motor Cars",
        "url": "https://www.capitalmotorcars.com/",
        "telephone": "+1-201-509-5555",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "251 Morris Ave",
          "addressLocality": "Springfield Township",
          "addressRegion": "NJ",
          "postalCode": "07081",
          "addressCountry": "US"
        },
        "areaServed": ["New Jersey", "New York", "Pennsylvania", "Connecticut"],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "5.0",
          "reviewCount": "780"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.capitalmotorcars.com/#faq",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      }
    ]
  };

  return { title, description, semanticBody, routeSchemaJson: schemaJson };
}

export function buildBrandPageContent({ routePath, sitemapUrls, vehicleMap }) {
  const brandSlug = routePath.replace(/^brand\//, "");
  const brandName = resolveBrandFromSlug(brandSlug);
  const entry = getBrandEntry(brandName);

  const title = `Best ${brandName} Lease Deals NJ & NY (December 2026) | $0 Down | Capital Motor Cars`;
  const description = entry
    ? cleanDashes(entry.metaDesc).replace(/2026/g, "December 2026").slice(0, 160)
    : `Discover December 2026 ${brandName} lease deals in New Jersey and New York. Wholesale broker pricing, true $0 down specials, and free doorstep delivery with Capital Motor Cars.`;

  const introHeadline = entry ? cleanDashes(entry.introHeadline) : `Wholesale ${brandName} Leasing in New Jersey & New York`;
  const introBody = entry
    ? cleanDashes(entry.introBody)
    : `Capital Motor Cars secures exclusive December 2026 ${brandName} lease programs directly through authorized dealer fleet networks across NJ, NY, PA, and CT, eliminating showroom markups.`;
  const heritage = entry
    ? cleanDashes(entry.heritage)
    : `${brandName} delivers engineering precision, strong residual values, and sought-after technology across its 2026 and 2027 lineup.`;
  const leaseVsBuy = entry
    ? cleanDashes(entry.leaseVsBuy)
    : `Leasing a new ${brandName} protects you from steep multi-year depreciation while keeping you under full factory bumper-to-bumper warranty coverage with lower monthly commitments.`;
  const features = entry?.features || [
    { title: "Buy-Rate Money Factors", desc: `Direct captive financing on every ${brandName} lease with zero dealer rate markup.` },
    { title: "True $0 Down Structures", desc: `Structure your ${brandName} lease with zero capital cost reduction due at signing.` },
    { title: "Doorstep Delivery", desc: `Your new ${brandName} is delivered straight to your NJ or NY home or office.` }
  ];
  const faqs = (entry?.faqs || [
    { q: `Can I lease a ${brandName} with $0 down?`, a: `Yes. Capital Motor Cars structures true $0 down ${brandName} leases across NJ and NY.` },
    { q: `What credit score is needed to lease a ${brandName}?`, a: `Tier 1 captive rates typically require a 700+ FICO Auto Score, though multiple security deposits and flexible tiers are available.` }
  ]).map(f => ({ q: cleanDashes(f.q), a: cleanDashes(f.a) }));

  const brandVehicles = sitemapUrls.filter(u => u.startsWith(`vehicles/${brandSlug}-`) || u.startsWith(`vehicles/${brandSlug.split("-")[0]}-`));
  const brandCities = sitemapUrls.filter(u => u.startsWith(`${brandSlug}-lease-deals-`)).slice(0, 12);

  const semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <section class="max-w-5xl mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-muted-foreground mb-4">
        <a href="/" class="hover:underline">Home</a> &gt; <a href="/brands" class="hover:underline">Brands</a> &gt; <span>${escapeHtml(brandName)}</span>
      </nav>
      <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">${escapeHtml(brandName)} Lease Deals &amp; December 2026 Specials in NJ &amp; NY</h1>
      <p class="text-lg text-muted-foreground leading-relaxed mb-8">${escapeHtml(introBody)}</p>

      <div class="p-6 rounded-2xl border border-accent/20 bg-card mb-8">
        <h2 class="text-2xl font-bold mb-3">${escapeHtml(introHeadline)}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          ${features.map(ft => `
            <div class="p-4 rounded-xl border border-border bg-background/50">
              <h3 class="font-bold text-foreground mb-1">${escapeHtml(cleanDashes(ft.title))}</h3>
              <p class="text-sm text-muted-foreground">${escapeHtml(cleanDashes(ft.desc))}</p>
            </div>
          `).join("")}
        </div>
      </div>

      ${brandVehicles.length > 0 ? `
      <div class="mb-8">
        <h2 class="text-2xl font-bold mb-4">Available ${escapeHtml(brandName)} Models to Lease</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          ${brandVehicles.map(u => {
            const slug = u.replace(/^vehicles\//, "");
            const v = vehicleMap.get(slug);
            const label = v ? v.name : slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
            return `<a href="/${u}" class="p-3 rounded-xl border border-border bg-card text-sm font-semibold">${escapeHtml(label)} Lease</a>`;
          }).join("\n          ")}
        </div>
      </div>` : ""}

      <div class="p-6 rounded-2xl border border-border bg-card mb-8">
        <h2 class="text-2xl font-bold mb-3">Why Lease a ${escapeHtml(brandName)} Instead of Buying?</h2>
        <p class="text-muted-foreground leading-relaxed mb-4">${escapeHtml(leaseVsBuy)}</p>
        <h3 class="text-lg font-bold mb-2">${escapeHtml(brandName)} Brand Heritage &amp; Lineup</h3>
        <p class="text-muted-foreground leading-relaxed">${escapeHtml(heritage)}</p>
      </div>

      ${brandCities.length > 0 ? `
      <div class="mb-8">
        <h2 class="text-xl font-bold mb-3">${escapeHtml(brandName)} Lease Delivery Across New Jersey</h2>
        <div class="flex flex-wrap gap-2">
          ${brandCities.map(u => {
            const cityLabel = u.replace(`${brandSlug}-lease-deals-`, "").split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
            return `<a href="/${u}" class="px-3 py-1.5 rounded-lg border border-border bg-card text-xs font-semibold">${escapeHtml(brandName)} Lease ${escapeHtml(cityLabel)}, NJ</a>`;
          }).join("\n          ")}
        </div>
      </div>` : ""}

      <div class="p-6 rounded-2xl border border-border bg-card mb-8">
        <h2 class="text-2xl font-bold mb-4">${escapeHtml(brandName)} Leasing FAQs</h2>
        <div class="space-y-4 text-sm text-muted-foreground">
          ${faqs.map(f => `
            <div>
              <h3 class="font-semibold text-foreground mb-1">${escapeHtml(f.q)}</h3>
              <p>${escapeHtml(f.a)}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="flex flex-wrap gap-4">
        <a href="/contact" class="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold">Request a ${escapeHtml(brandName)} Quote</a>
        <a href="/car-lease-deals-new-jersey" class="inline-block px-6 py-3 rounded-xl border border-border font-bold">All NJ Lease Specials</a>
        <a href="tel:+12015095555" class="inline-block px-6 py-3 font-bold text-accent">Call (201) 509-5555</a>
      </div>
    </section>
  </main>
</div>`;

  const routeSchemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoDealer",
        "@id": `https://www.capitalmotorcars.com/${routePath}#dealer`,
        "name": `Capital Motor Cars - ${brandName} Leasing`,
        "description": description,
        "url": `https://www.capitalmotorcars.com/${routePath}`,
        "telephone": "+1-201-509-5555",
        "areaServed": ["New Jersey", "New York"]
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.capitalmotorcars.com/" },
          { "@type": "ListItem", "position": 2, "name": "Brands", "item": "https://www.capitalmotorcars.com/brands" },
          { "@type": "ListItem", "position": 3, "name": brandName, "item": `https://www.capitalmotorcars.com/${routePath}` }
        ]
      }
    ]
  };

  return { title, description, semanticBody, routeSchemaJson };
}

export function buildLocalPageContent({ routePath, cityDataMap, sitemapUrls }) {
  // Matches either `car-leasing-<city>-nj` or `<brand>-lease-deals-<city>`
  let brandSlug = null;
  let citySlug = "";
  if (routePath.includes("-lease-deals-")) {
    const parts = routePath.split("-lease-deals-");
    brandSlug = parts[0];
    citySlug = parts[1].replace(/-nj$/, "");
  } else {
    citySlug = routePath.replace(/^car-leasing-/, "").replace(/-nj$/, "");
  }

  const cityName = citySlug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  const brandName = brandSlug ? resolveBrandFromSlug(brandSlug) : null;
  const brandEntry = brandName ? getBrandEntry(brandName) : null;
  const cityInfo = cityDataMap[citySlug] || cityDataMap[citySlug.replace(/-county$/, "")] || null;

  const title = brandName
    ? `${brandName} Lease Deals in ${cityName}, NJ (December 2026) | $0 Down | Capital Motor Cars`
    : `Car Leasing in ${cityName}, NJ | Auto Broker Concierge | Capital Motor Cars`;
  const description = brandName
    ? `Get wholesale December 2026 ${brandName} lease deals delivered straight to ${cityName}, NJ. True $0 down options, buy-rate financing, and zero dealership markups.`
    : `Stress-free car leasing and wholesale auto broker concierge in ${cityName}, New Jersey. All makes and models with $0 down options and complimentary doorstep delivery.`;

  const introText = cityInfo
    ? cleanDashes(cityInfo.intro)
    : `${cityName} drivers choose Capital Motor Cars for transparent wholesale fleet lease pricing, true captive bank buy-rates, and complimentary doorstep vehicle delivery without stepping foot inside a retail showroom.`;
  const driveText = cityInfo
    ? cleanDashes(cityInfo.driveContext)
    : `Whether commuting into Manhattan, Newark, or across New Jersey highways, our concierge structures mileage tiers (7,500 to 15,000 miles per year) around your exact driving pattern.`;
  const marketText = cityInfo
    ? cleanDashes(cityInfo.marketNote)
    : `In New Jersey, sales tax of 6.625% is calculated on your total lease payment stream. We optimize capitalized cost reductions and manufacturer incentives to lower your taxable lease base.`;
  const county = cityInfo?.county || "New Jersey";
  const nearby = cityInfo?.nearbyCities || ["Paramus", "Springfield", "Hoboken", "Jersey City", "Short Hills"];

  const faqs = [
    {
      q: `How does ${brandName ? brandName + " " : ""}home delivery work in ${cityName}, NJ?`,
      a: `Once you approve your itemized lease quote, Capital Motor Cars completes MVC registration and insurance verification remotely and delivers your vehicle directly to your home or office in ${cityName} or anywhere in ${county}.`
    },
    {
      q: `Can I get a $0 down ${brandName ? brandName + " " : ""}lease in ${cityName}?`,
      a: `Yes. Every ${brandName || "new vehicle"} lease we structure for ${cityName} residents can be customized with $0 capitalized cost reduction or rolled into a Sign & Drive payment.`
    }
  ];

  const semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <section class="max-w-4xl mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-muted-foreground mb-4">
        <a href="/" class="hover:underline">Home</a> &gt; ${brandName ? `<a href="/brand/${brandSlug}" class="hover:underline">${escapeHtml(brandName)}</a> &gt; ` : ""}<span>${escapeHtml(cityName)}, NJ</span>
      </nav>
      <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">${escapeHtml(brandName ? `${brandName} Lease Deals in ${cityName}, NJ` : `Car Leasing & Auto Broker Concierge in ${cityName}, NJ`)}</h1>
      <p class="text-lg text-muted-foreground leading-relaxed mb-8">${escapeHtml(introText)}</p>

      <div class="p-6 rounded-2xl border border-accent/20 bg-card mb-8">
        <h2 class="text-2xl font-bold mb-3">Local Commute &amp; ${escapeHtml(county)} Market Insights</h2>
        <p class="text-muted-foreground leading-relaxed mb-4">${escapeHtml(driveText)}</p>
        <p class="text-muted-foreground leading-relaxed">${escapeHtml(marketText)}</p>
      </div>

      ${brandEntry ? `
      <div class="p-6 rounded-2xl border border-border bg-card mb-8">
        <h2 class="text-2xl font-bold mb-3">Why Lease a ${escapeHtml(brandName)} in ${escapeHtml(cityName)}?</h2>
        <p class="text-muted-foreground leading-relaxed mb-4">${escapeHtml(cleanDashes(brandEntry.leaseVsBuy))}</p>
        <ul class="list-disc pl-6 space-y-2 text-muted-foreground">
          ${brandEntry.features.map(f => `<li><strong>${escapeHtml(cleanDashes(f.title))}:</strong> ${escapeHtml(cleanDashes(f.desc))}</li>`).join("")}
        </ul>
      </div>` : ""}

      <div class="p-6 rounded-2xl border border-border bg-card mb-8">
        <h2 class="text-xl font-bold mb-3">Serving ${escapeHtml(cityName)} &amp; Surrounding ${escapeHtml(county)} Communities</h2>
        <p class="text-sm text-muted-foreground mb-4">Complimentary vehicle delivery is available throughout ${escapeHtml(nearby.join(", "))} and all surrounding New Jersey ZIP codes.</p>
        <div class="flex flex-wrap gap-3 text-sm font-semibold">
          ${brandSlug ? `<a href="/brand/${brandSlug}" class="text-accent hover:underline">All ${escapeHtml(brandName)} Lease Models &rarr;</a>` : ""}
          <a href="/car-lease-deals-new-jersey" class="text-accent hover:underline">December 2026 NJ Lease Deals &rarr;</a>
          <a href="/lease-calculator" class="text-accent hover:underline">Car Lease Calculator &rarr;</a>
          <a href="/trade-in" class="text-accent hover:underline">Appraise Your Trade-In &rarr;</a>
        </div>
      </div>

      <div class="p-6 rounded-2xl border border-border bg-card mb-8">
        <h2 class="text-xl font-bold mb-4">${escapeHtml(cityName)} Leasing FAQs</h2>
        <div class="space-y-4 text-sm text-muted-foreground">
          ${faqs.map(f => `
            <div>
              <h3 class="font-semibold text-foreground mb-1">${escapeHtml(f.q)}</h3>
              <p>${escapeHtml(f.a)}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="flex flex-wrap gap-4">
        <a href="/contact" class="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold">Get a Quote in ${escapeHtml(cityName)}</a>
        <a href="tel:+12015095555" class="inline-block px-6 py-3 font-bold text-accent">Call (201) 509-5555</a>
      </div>
    </section>
  </main>
</div>`;

  const routeSchemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutomotiveBusiness",
        "@id": `https://www.capitalmotorcars.com/${routePath}#localbusiness`,
        "name": `Capital Motor Cars - ${brandName ? brandName + " " : ""}${cityName}, NJ`,
        "description": description,
        "parentOrganization": { "@id": "https://www.capitalmotorcars.com/#organization" },
        "areaServed": [cityName, county, "New Jersey"],
        "telephone": "+1-201-509-5555",
        "url": `https://www.capitalmotorcars.com/${routePath}`
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.capitalmotorcars.com/" },
          { "@type": "ListItem", "position": 2, "name": brandName ? `${brandName} ${cityName}` : cityName, "item": `https://www.capitalmotorcars.com/${routePath}` }
        ]
      }
    ]
  };

  return { title, description, semanticBody, routeSchemaJson };
}
