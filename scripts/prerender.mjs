import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";
import {
  loadCityData,
  loadVehicleTypes,
  buildHomepageContent,
  buildBrandPageContent,
  buildLocalPageContent,
  buildModelLeasePageContent,
  buildCategoryHubContent,
  buildComparisonPageContent
} from "./prerender-templates.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const sitemapPath = path.join(rootDir, "public", "sitemap.xml");

if (!fs.existsSync(distDir)) {
  console.log("dist directory not found. Please run vite build first.");
  process.exit(0);
}

const baseIndexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatSlugToTitle(slug) {
  if (!slug) return "Capital Motor Cars";
  const acronyms = { bmw: "BMW", gmc: "GMC", suv: "SUV", nj: "NJ", ev: "EV", ny: "NY", amg: "AMG" };
  const parts = slug.replace(/^vehicles\//, "").replace(/^car-leasing-/, "").replace(/-nj$/, "").split("-");
  return parts.map(p => acronyms[p.toLowerCase()] || (p.charAt(0).toUpperCase() + p.slice(1))).join(" ");
}

function buildSeoTitle(rawTitle) {
  if (!rawTitle) return "Capital Motor Cars";
  const clean = rawTitle.trim();
  if (clean.includes("Capital Motor Cars") || clean.includes("CMC")) {
    return clean;
  }
  if (clean.length <= 42) {
    return `${clean} | Capital Motor Cars`;
  }
  if (clean.length <= 53) {
    return `${clean} | CMC`;
  }
  return clean;
}

function renderMarkdownToHtml(markdown) {
  if (!markdown) return "";
  const normalized = markdown.replace(/\\n/g, "\n");
  const lines = normalized.split("\n");
  let html = "";
  let tableRows = [];
  let listItems = [];
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      if (inList) {
        html += `<ul class="list-disc pl-6 mb-4 space-y-1">${listItems.map(item => `<li>${item}</li>`).join("")}</ul>`;
        inList = false;
        listItems = [];
      }
      continue;
    }

    if (/^(\s*[-*_]\s*){3,}$/.test(line)) {
      html += "<hr class=\"my-8 border-t border-border/40\" />";
      continue;
    }

    if (line.startsWith("### ")) {
      html += `<h3 class="text-xl font-bold mt-6 mb-3 text-foreground">${escapeHtml(line.replace(/^###\s+/, ""))}</h3>`;
      continue;
    }
    if (line.startsWith("## ")) {
      html += `<h2 class="text-2xl font-black mt-8 mb-4 text-foreground tracking-tight">${escapeHtml(line.replace(/^##\s+/, ""))}</h2>`;
      continue;
    }

    if (line.startsWith("|")) {
      tableRows.push(line);
      if (i === lines.length - 1 || !lines[i + 1].trim().startsWith("|")) {
        const headers = tableRows[0].split("|").map(c => c.trim()).filter(Boolean);
        const rows = tableRows.slice(2).map(r => r.split("|").map(c => c.trim()).filter(Boolean));
        html += `<div class="overflow-x-auto my-6 border border-accent/20 rounded-2xl"><table class="w-full text-left border-collapse"><thead class="bg-accent/5"><tr>`;
        headers.forEach(h => { html += `<th class="p-3 text-sm font-bold uppercase">${escapeHtml(h)}</th>`; });
        html += `</tr></thead><tbody>`;
        rows.forEach(r => {
          html += `<tr class="border-b border-accent/10">`;
          r.forEach(c => { html += `<td class="p-3 text-sm">${escapeHtml(c)}</td>`; });
          html += `</tr>`;
        });
        html += `</tbody></table></div>`;
        tableRows = [];
      }
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      inList = true;
      listItems.push(escapeHtml(line.replace(/^[-*]\s+/, "")));
      continue;
    }

    if (inList) {
      html += `<ul class="list-disc pl-6 mb-4 space-y-1">${listItems.map(item => `<li>${item}</li>`).join("")}</ul>`;
      inList = false;
      listItems = [];
    }

    html += `<p class="mb-4 leading-relaxed text-muted-foreground">${escapeHtml(line)}</p>`;
  }

  if (inList) {
    html += `<ul class="list-disc pl-6 mb-4 space-y-1">${listItems.map(item => `<li>${item}</li>`).join("")}</ul>`;
  }

  return html;
}

function extractFaqsFromContent(content) {
  const faqs = [];
  if (!content) return faqs;
  const parts = content.split(/### Frequently Asked Questions/i);
  if (parts.length < 2) return faqs;

  const faqText = parts[1];
  const qRegex = /###\s+([^\n\r?]+(?:\?|:))\s*([\s\S]*?)(?=(?:###|\n\n--|$))/g;
  let match;
  while ((match = qRegex.exec(faqText)) !== null) {
    const q = match[1].trim();
    const a = match[2].trim().replace(/\n+/g, " ").slice(0, 350);
    if (q && a) {
      faqs.push({ question: q, answer: a });
    }
  }
  return faqs;
}

// 1. Load blog dictionary from mockBlogs.ts using esbuild
let blogMap = new Map();
try {
  const js = execSync("npx esbuild src/data/mockBlogs.ts --format=cjs", { maxBuffer: 25 * 1024 * 1024 }).toString();
  const mod = { exports: {} };
  const fn = new Function("module", "exports", js);
  fn(mod, mod.exports);
  const blogs = mod.exports.mockBlogs || [];
  for (const b of blogs) {
    if (b && b.slug) {
      blogMap.set(b.slug, b);
    }
  }
  console.log(`Loaded ${blogMap.size} full blog posts from mockBlogs.`);
} catch (e) {
  console.warn("Could not load mockBlogs via esbuild:", e.message);
}

const allBlogList = Array.from(blogMap.values());

function getRelatedBlogs(currentSlug, currentCategory) {
  const others = allBlogList.filter(b => b.slug !== currentSlug);
  const sameCat = others.filter(b => b.category && b.category.toLowerCase() === (currentCategory || "").toLowerCase());
  const diffCat = others.filter(b => !b.category || b.category.toLowerCase() !== (currentCategory || "").toLowerCase());
  const selected = [...sameCat.slice(0, 4)];
  if (selected.length < 4) {
    selected.push(...diffCat.slice(0, 4 - selected.length));
  }
  return selected;
}

// Curated overrides for standard static pages
const curatedMeta = {
  "": {
    title: "Car Leasing & Auto Broker NJ | Capital Motor Cars | $0 Down Deals",
    description: "Top-rated New Jersey auto broker and car leasing concierge. 5.0 stars across 780+ verified Google reviews. Wholesale lease deals, $0 down options, and doorstep delivery across NJ & NY.",
  },
  "about": {
    title: "About Us | Capital Motor Cars | Our Story & Leadership",
    description: "Car leasing and auto broker concierge experts in New Jersey and New York. Learn about our story, founder Christopher Amico, and transparent pricing model.",
  },
  "services": {
    title: "Car Leasing & Auto Broker Services | Capital Motor Cars NJ",
    description: "Comprehensive auto leasing, trade-in valuation, lease returns, credit assistance, and doorstep delivery services in New Jersey and New York.",
  },
  "services/car-leasing": {
    title: "Car Leasing Services NJ & NY | Capital Motor Cars",
    description: "Stress free car leasing in New Jersey and New York. Pre-negotiated wholesale fleet pricing, zero dealer markup, and free home delivery.",
  },
  "services/credit": {
    title: "Car Lease Financing & Credit Assistance | Capital Motor Cars",
    description: "Fast, secure auto lease approvals and transparent credit guidance. We work with captive finance banks to get you approved at true buy-rate terms.",
  },
  "services/trade-in": {
    title: "Vehicle Trade-In & Equity Extraction | Capital Motor Cars",
    description: "Appraise and trade in your existing vehicle. Extract positive lease equity or roll value seamlessly into your next new car lease.",
  },
  "trade-in-value": {
    title: "Instant Trade-In Value Estimate | Capital Motor Cars NJ",
    description: "Get an accurate, market-grounded trade-in valuation for your car in minutes. Transparent appraisals with zero lowball dealership games.",
  },
  "services/lease-return": {
    title: "Car Lease Return Service NJ | Capital Motor Cars",
    description: "Pre-return inspection, disposition fee guidance, and repair coordination so you return your leased vehicle without surprise penalty fees.",
  },
  "lease-calculator": {
    title: "Car Lease Calculator NJ | Capital Motor Cars",
    description: "Broker-grade lease payment calculator for New Jersey drivers. Calculate monthly payment, money factor, residual, and NJ EV sales tax savings.",
  },
  "brands": {
    title: "All Car Brands & Vehicle Makes | Capital Motor Cars",
    description: "Explore lease specials across all major luxury, SUV, performance, and electric vehicle brands including BMW, Mercedes, Audi, Porsche, and Kia.",
  },
  "contact": {
    title: "Contact Capital Motor Cars | New Jersey Auto Broker Concierge",
    description: "Get in touch with our auto leasing consultants in Springfield, Marlton, and Edgewater NJ. Request a transparent, zero-markup vehicle quote.",
  },
  "credit-application": {
    title: "Secure Online Credit Application | Capital Motor Cars",
    description: "Apply online in minutes with 256-bit encryption. Fast approvals for new car lease and finance deals with top tier automotive lenders.",
  },
  "blog": {
    title: "Auto Leasing Guides, Reviews & Market Insights | Capital Motor Cars",
    description: "Expert automotive advice, model reliability reviews, lease vs buy comparisons, and monthly car lease deal breakdowns.",
  },
  "car-lease-deals-new-jersey": {
    title: "Best Car Lease Deals in New Jersey (2026 Specials) | $0 Down | Capital Motor Cars",
    description: "Explore the best 2026 car lease deals in New Jersey with $0 down payment options, pre-negotiated wholesale fleet pricing, and free doorstep delivery across NJ.",
  },
  "auto-leasing-new-jersey": {
    title: "Licensed Car Lease Broker NJ | Capital Motor Cars | New Jersey Auto Leasing",
    description: "Work with New Jersey's trusted licensed car lease broker. Skip dealership markups with wholesale fleet rates, $0 down lease options, and free doorstep delivery across NJ.",
  },
  "quiz": {
    title: "Car Lease Matchmaker Quiz | Capital Motor Cars",
    description: "Take our 2-minute interactive car lease quiz to find the perfect vehicle matching your budget, lifestyle, and driving preferences in New Jersey.",
  },
};

// Add all blogs into curatedMeta
for (const [slug, blog] of blogMap.entries()) {
  const baseTitle = blog.seo_title || blog.title;
  curatedMeta[slug] = {
    title: buildSeoTitle(baseTitle),
    description: (blog.seo_description || blog.excerpt || blog.title).slice(0, 160),
    isBlog: true,
    blogData: blog
  };
}

// Read sitemap.xml to extract all URLs
let sitemapUrls = [];
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, "utf-8");
  const locMatches = [...sitemapXml.matchAll(/<loc>https:\/\/www\.capitalmotorcars\.com\/?([^<]*)<\/loc>/g)];
  sitemapUrls = locMatches.map(m => m[1].replace(/^\/|\/$/g, "")).filter(Boolean);
}

const LOW_INTENT_NOINDEX_SLUGS = new Set([
  "wheel-squeaks-when-driving",
  "car-key-not-working-in-ignition",
  "car-skidding-in-winter",
  "bent-rim-repair-cost",
  "honda-crv-maintenance-costs",
  "bmw-3-series-maintenance-costs",
  "chevy-tahoe-maintenance-costs",
  "porsche-macan-maintenance-costs",
  "volvo-s60-reliability",
  "lexus-rx350-reliability-guide",
  "hyundai-sonata-reliability",
  "audi-a4-reliability-long-term-performance-and-durability",
  "lemon-and-baking-soda-for-cleaning-headlights",
  "can-you-put-turbo-in-any-car",
  "choose-right-car-based-zodiac-sign",
  "the-most-iconic-movie-cars-of-the-last-20-years",
  "4x4-tyre-size-guide",
  "are-fiats-good-cars",
  "are-jaguars-good-cars",
  "are-chevy-cruze-good-cars",
  "are-ford-edge-good-cars",
  "are-dodge-challengers-reliable",
  "are-nissan-murano-good-cars",
  "are-nissan-rogue-good-cars"
]);

const cityDataMap = loadCityData();
const vehicleMap = await loadVehicleTypes(rootDir);

const allRoutes = new Set(["", ...Object.keys(curatedMeta).filter(Boolean), ...sitemapUrls]);
let generatedCount = 0;

for (const routePath of allRoutes) {
  const targetDir = routePath ? path.join(distDir, routePath) : distDir;
  fs.mkdirSync(targetDir, { recursive: true });

  const canonicalUrl = routePath ? `https://www.capitalmotorcars.com/${routePath}` : "https://www.capitalmotorcars.com/";
  let title = buildSeoTitle(formatSlugToTitle(routePath));
  let description = `Explore the best lease deals, zero-markup pricing, and free doorstep delivery on ${formatSlugToTitle(routePath)} with Capital Motor Cars.`;
  let isBlog = false;
  let blogData = null;
  let precomputed = null;

  const categoryHubs = new Set([
    "suv-lease-deals", "luxury-car-lease-deals", "luxury-car-leasing-nj",
    "ev-lease-deals", "truck-lease-deals", "minivan-lease-deals",
    "hybrid-car-lease-deals", "sedan-lease-deals", "crossover-lease-deals",
    "coupe-lease-deals", "convertible-lease-deals", "sports-car-lease-deals",
    "reviews", "business-leasing", "how-it-works", "faq",
    "locations", "blog"
  ]);

  if (routePath === "" || routePath === "car-lease-deals-new-jersey" || routePath === "auto-leasing-new-jersey" || routePath === "brands") {
    precomputed = buildHomepageContent({ sitemapUrls, vehicleMap, allBlogList });
    if (curatedMeta[routePath]) {
      title = curatedMeta[routePath].title;
      description = curatedMeta[routePath].description;
    } else {
      title = precomputed.title;
      description = precomputed.description;
    }
  } else if (routePath.startsWith("brand/")) {
    precomputed = buildBrandPageContent({ routePath, sitemapUrls, vehicleMap });
    title = precomputed.title;
    description = precomputed.description;
  } else if (routePath.startsWith("car-leasing-") || routePath.includes("-lease-deals-")) {
    precomputed = buildLocalPageContent({ routePath, cityDataMap, sitemapUrls });
    title = precomputed.title;
    description = precomputed.description;
  } else if (categoryHubs.has(routePath)) {
    precomputed = buildCategoryHubContent({ routePath, sitemapUrls, vehicleMap, allBlogList });
    title = precomputed.title;
    description = precomputed.description;
  } else if (routePath.startsWith("comparisons/")) {
    precomputed = buildComparisonPageContent({ routePath });
    title = precomputed.title;
    description = precomputed.description;
  } else if (routePath.startsWith("vehicles/") || routePath.endsWith("-lease-nj") || routePath === "chevy-suburban-lease-deals" || routePath === "bmw-car-lease") {
    precomputed = buildModelLeasePageContent({ routePath, vehicleMap, sitemapUrls });
    title = precomputed.title;
    description = precomputed.description;
  } else if (curatedMeta[routePath]) {
    title = curatedMeta[routePath].title;
    description = curatedMeta[routePath].description;
    isBlog = Boolean(curatedMeta[routePath].isBlog);
    blogData = curatedMeta[routePath].blogData;
  }

  let pageHtml = baseIndexHtml;
  pageHtml = pageHtml.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(title)}<\/title>`);
  pageHtml = pageHtml.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${escapeHtml(description)}">`);
  pageHtml = pageHtml.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonicalUrl}">`);
  pageHtml = pageHtml.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}">`);
  pageHtml = pageHtml.replace(/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}">`);
  pageHtml = pageHtml.replace(/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${canonicalUrl}">`);
  pageHtml = pageHtml.replace(/<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(title)}">`);
  pageHtml = pageHtml.replace(/<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${escapeHtml(description)}">`);

  const pageImage = (isBlog && blogData && (blogData.cover_image_url || blogData.featured_image))
    ? (blogData.cover_image_url || blogData.featured_image)
    : "https://www.capitalmotorcars.com/shared-img.png?v=2";
  pageHtml = pageHtml.replace(/<meta\s+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${escapeHtml(pageImage)}">`);
  pageHtml = pageHtml.replace(/<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${escapeHtml(pageImage)}">`);

  // Build semantic pre-rendered body HTML & JSON-LD
  let semanticBody = "";
  let routeSchemaJson = null;
  if (precomputed) {
    semanticBody = precomputed.semanticBody;
    routeSchemaJson = precomputed.routeSchemaJson;
  } else if (isBlog && blogData) {
    const renderedContent = renderMarkdownToHtml(blogData.content);
    const faqs = extractFaqsFromContent(blogData.content);
    const isProblemArticle = /reliability|squeak|problem|issue|repair|maintenance|broken|fault|noise|defect|key|lock|bearing|transmission|hybrid|battery|engine/i.test(blogData.slug + " " + blogData.title + " " + (blogData.seo_keywords || ""));
    const repairCardHtml = isProblemArticle ? `
      <aside aria-label="Repair to Lease Upgrade" class="my-12 p-8 rounded-3xl border-2 border-accent/30 bg-card/60 shadow-xl">
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-accent text-white mb-3">Smart Ownership Upgrade</span>
        <h3 class="text-2xl md:text-3xl font-black text-foreground mb-3">Tired of Repair Bills &amp; Mechanical Headaches?</h3>
        <p class="text-muted-foreground text-base leading-relaxed mb-6">Don&apos;t pour thousands into aging parts, brake overhauls, or transmission diagnostics. Trade in your vehicle at top market value, even with existing squeaks or issues, and drive a brand-new 2026 vehicle with <strong>$0 down</strong> and <strong>complete factory warranty coverage</strong>.</p>
        <div class="flex flex-wrap gap-4">
          <a href="/trade-in-value" class="inline-block bg-accent text-white font-bold px-6 py-3 rounded-xl hover:bg-accent/90">Value Your Trade-In &amp; Get Lease Quote &rarr;</a>
          <a href="/car-lease-deals-new-jersey" class="inline-block border border-accent/30 text-foreground font-bold px-6 py-3 rounded-xl hover:bg-accent/10">Browse NJ Lease Specials</a>
          <a href="tel:12015095555" class="inline-block text-accent font-bold py-3 px-2">Call (201) 509-5555</a>
        </div>
      </aside>` : "";

    const relatedBlogs = getRelatedBlogs(blogData.slug, blogData.category);
    const relatedHtml = `
      <section aria-label="Related Automotive Guides &amp; Lease Deals" class="mt-12 pt-8 border-t border-accent/20">
        <h3 class="text-2xl font-black text-foreground mb-6">Related Automotive Guides &amp; Lease Specials</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          ${relatedBlogs.map(rb => `
            <a href="/${rb.slug}" class="block p-5 rounded-2xl border border-accent/20 bg-card hover:border-accent transition-all group">
              <span class="text-xs font-bold uppercase tracking-wider text-accent">${escapeHtml(rb.category || "Automotive Guide")}</span>
              <h4 class="font-bold text-foreground text-lg mt-1 group-hover:text-accent transition-colors">${escapeHtml(rb.title)}</h4>
              <p class="text-xs text-muted-foreground mt-2 line-clamp-2">${escapeHtml(rb.excerpt || "")}</p>
            </a>
          `).join("")}
        </div>
        <div class="p-6 rounded-2xl bg-muted/40 border border-accent/10">
          <h4 class="text-base font-bold text-foreground mb-2">Explore Capital Motor Cars Key Resources:</h4>
          <div class="flex flex-wrap gap-4 text-sm font-semibold">
            <a href="/car-lease-deals-new-jersey" class="text-accent hover:underline">Best NJ Lease Deals &rarr;</a>
            <a href="/lease-calculator" class="text-accent hover:underline">Car Lease Calculator &rarr;</a>
            <a href="/trade-in-value" class="text-accent hover:underline">Instant Trade-In Appraisal &rarr;</a>
            <a href="/auto-broker-vs-dealership-new-jersey" class="text-accent hover:underline">Auto Broker vs Dealership &rarr;</a>
            <a href="/bad-credit-car-lease-new-jersey" class="text-accent hover:underline">Bad Credit Auto Leasing &rarr;</a>
            <a href="/cars-for-lease-broker-nyc" class="text-accent hover:underline">NYC Auto Broker Concierge &rarr;</a>
            <a href="/blog" class="text-accent hover:underline">Browse All 310+ Automotive Guides &rarr;</a>
          </div>
        </div>
      </section>`;

    semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <article class="max-w-4xl mx-auto px-4 py-12">
      <header class="mb-8">
        <nav aria-label="Breadcrumb" class="text-sm text-muted-foreground mb-4">
          <a href="/" class="hover:underline">Home</a> &gt; <a href="/blog" class="hover:underline">Blog</a> &gt; <span>${escapeHtml(blogData.title)}</span>
        </nav>
        <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">${escapeHtml(blogData.title)}</h1>
        <div class="flex items-center gap-4 text-sm text-muted-foreground mb-6">
          <span>By <strong>Christopher Amico</strong> (President & CEO)</span>
          <span>•</span>
          <time datetime="${blogData.published_at || "2026-08-01"}">${new Date(blogData.published_at || "2026-08-01").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
        </div>
        ${blogData.excerpt ? `<p class="text-lg text-muted-foreground leading-relaxed italic border-l-4 border-accent pl-4 py-1 mb-8">${escapeHtml(blogData.excerpt)}</p>` : ""}
        ${blogData.cover_image_url ? `
        <figure class="mb-8 overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
          <img src="${escapeHtml(blogData.cover_image_url)}" alt="${escapeHtml(blogData.title)}" class="w-full h-auto object-cover aspect-video" fetchpriority="high" loading="lazy" decoding="async" />
        </figure>` : ""}
        ${(blogData.excerpt || blogData.seo_description) ? `
        <section aria-label="Key Takeaways &amp; Quick Summary" class="my-8 p-6 sm:p-7 rounded-3xl border-2 border-accent/25 bg-accent/[0.04] shadow-sm">
          <div class="flex items-center gap-2 text-accent font-black text-xs sm:text-sm uppercase tracking-wider mb-2">
            <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            <span>Key Takeaways &amp; Quick Answer</span>
          </div>
          <p class="text-base sm:text-lg text-foreground font-semibold leading-relaxed">${escapeHtml(blogData.excerpt || blogData.seo_description)}</p>
        </section>` : ""}
      </header>
      <div class="prose dark:prose-invert max-w-none text-foreground">
        ${renderedContent}
      </div>
      ${repairCardHtml}
      ${relatedHtml}
      <footer class="mt-16 p-6 rounded-2xl border border-accent/20 bg-card">
        <h3 class="text-lg font-bold">About the Author: Christopher Amico</h3>
        <p class="text-sm text-muted-foreground mt-1">Christopher Amico has over 30 years of automotive industry experience, including corporate background at Mercedes-Benz and consulting for BMW North America. He founded Capital Motor Cars to bring transparent wholesale fleet pricing, true bank buy-rate financing, and zero dealership games to car leasing in New Jersey and New York.</p>
        <p class="mt-3"><a href="/contact" class="text-accent font-semibold hover:underline">Contact Capital Motor Cars</a> | Call: (201) 509-5555</p>
      </footer>
    </article>
  </main>
</div>`;

    const schemaGraph = [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        "isPartOf": { "@id": "https://www.capitalmotorcars.com/#website" },
        "headline": blogData.title,
        "description": blogData.excerpt || blogData.seo_description || description,
        "url": canonicalUrl,
        "datePublished": blogData.published_at || "2026-08-01T00:00:00Z",
        "dateModified": blogData.updated_at || blogData.published_at || "2026-09-14T00:00:00Z",
        "mainEntityOfPage": canonicalUrl,
        "author": {
          "@type": "Person",
          "name": "Christopher Amico",
          "jobTitle": "President & CEO",
          "worksFor": { "@id": "https://www.capitalmotorcars.com/#organization" },
          "sameAs": "https://www.linkedin.com/company/capital-motor-cars/"
        },
        "publisher": { "@id": "https://www.capitalmotorcars.com/#organization" },
        "image": blogData.cover_image_url || "https://www.capitalmotorcars.com/og/hero-bg.jpg"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.capitalmotorcars.com/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.capitalmotorcars.com/blog" },
          { "@type": "ListItem", "position": 3, "name": blogData.title, "item": canonicalUrl }
        ]
      }
    ];

    if (faqs.length > 0) {
      schemaGraph.push({
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.answer
          }
        }))
      });
    }

    routeSchemaJson = {
      "@context": "https://schema.org",
      "@graph": schemaGraph
    };
  } else if (routePath.startsWith("services/")) {
    const serviceName = formatSlugToTitle(routePath.replace("services/", ""));
    semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <section class="max-w-4xl mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-muted-foreground mb-4">
        <a href="/" class="hover:underline">Home</a> &gt; <a href="/services" class="hover:underline">Services</a> &gt; <span>${escapeHtml(serviceName)}</span>
      </nav>
      <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">${escapeHtml(title)}</h1>
      <p class="text-lg text-muted-foreground leading-relaxed mb-8">${escapeHtml(description)}</p>
      <div class="p-6 rounded-2xl border border-accent/20 bg-card mb-8">
        <h2 class="text-xl font-bold mb-2">Why Lease with Capital Motor Cars</h2>
        <ul class="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>Pre-negotiated wholesale fleet pricing ($1,500 to $4,000 below retail MSRP)</li>
          <li>Direct captive bank buy-rates with zero dealer APR markups</li>
          <li>$0 mandatory dealer add-on fees</li>
          <li>White-glove doorstep vehicle delivery across New Jersey and New York</li>
        </ul>
      </div>
      <p><a href="/contact" class="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold">Request a Custom Quote</a> or call <a href="tel:+12015095555" class="font-bold">(201) 509-5555</a></p>
    </section>
  </main>
</div>`;

    routeSchemaJson = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${canonicalUrl}#service`,
          "name": `${serviceName} Services`,
          "description": description,
          "provider": { "@id": "https://www.capitalmotorcars.com/#organization" },
          "areaServed": ["New Jersey", "New York"],
          "url": canonicalUrl
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.capitalmotorcars.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.capitalmotorcars.com/services" },
            { "@type": "ListItem", "position": 3, "name": serviceName, "item": canonicalUrl }
          ]
        }
      ]
    };
  } else if (routePath.startsWith("car-leasing-")) {
    const cityName = formatSlugToTitle(routePath);
    semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <section class="max-w-4xl mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-muted-foreground mb-4">
        <a href="/" class="hover:underline">Home</a> &gt; <span>${escapeHtml(cityName)}</span>
      </nav>
      <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">${escapeHtml(title)}</h1>
      <p class="text-lg text-muted-foreground leading-relaxed mb-8">${escapeHtml(description)}</p>
      <div class="p-6 rounded-2xl border border-accent/20 bg-card mb-8">
        <h2 class="text-xl font-bold mb-2">Car Leasing & Auto Broker Concierge in ${escapeHtml(cityName)}, NJ</h2>
        <p class="text-muted-foreground leading-relaxed mb-4">Capital Motor Cars delivers transparent wholesale fleet pricing, zero dealer markup, and complimentary white-glove doorstep delivery directly to your home or office in ${escapeHtml(cityName)} and surrounding New Jersey communities.</p>
        <ul class="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>True $0 down payment lease specials</li>
          <li>All makes and models (BMW, Mercedes-Benz, Audi, Porsche, Range Rover, Genesis, Kia, Hyundai)</li>
          <li>Complete lease trade-in equity realization and lease-return support</li>
        </ul>
      </div>
      <p><a href="/contact" class="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold">Get a Local Quote in ${escapeHtml(cityName)}</a> or call <a href="tel:+12015095555" class="font-bold">(201) 509-5555</a></p>
    </section>
  </main>
</div>`;

    routeSchemaJson = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AutomotiveBusiness",
          "@id": `${canonicalUrl}#localbusiness`,
          "name": `Capital Motor Cars - ${cityName}`,
          "description": description,
          "parentOrganization": { "@id": "https://www.capitalmotorcars.com/#organization" },
          "areaServed": cityName,
          "telephone": "+1-201-509-5555",
          "url": canonicalUrl
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.capitalmotorcars.com/" },
            { "@type": "ListItem", "position": 2, "name": cityName, "item": canonicalUrl }
          ]
        }
      ]
    };
  } else if (routePath.startsWith("vehicles/")) {
    const modelName = formatSlugToTitle(routePath);
    const brandName = modelName.split(" ")[0];
    semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <section class="max-w-4xl mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-muted-foreground mb-4">
        <a href="/" class="hover:underline">Home</a> &gt; <a href="/brands" class="hover:underline">Vehicles</a> &gt; <span>${escapeHtml(modelName)}</span>
      </nav>
      <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">${escapeHtml(title)}</h1>
      <p class="text-lg text-muted-foreground leading-relaxed mb-8">${escapeHtml(description)}</p>

      <div class="p-6 rounded-2xl border border-accent/20 bg-card mb-8">
        <h2 class="text-xl font-bold mb-3">2026 ${escapeHtml(modelName)} Lease Overview &amp; NJ Specials</h2>
        <p class="text-muted-foreground leading-relaxed mb-4">Looking to lease a new ${escapeHtml(modelName)} in New Jersey? Capital Motor Cars provides pre-negotiated wholesale fleet pricing, flexible lease term options (24 to 48 months), true $0 down payment lease structures, and complimentary doorstep delivery throughout New Jersey, New York, and Pennsylvania.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-sm">
          <div class="p-4 rounded-xl bg-background/50 border border-border">
            <h3 class="font-bold text-foreground mb-1">Wholesale Fleet Pricing</h3>
            <p class="text-muted-foreground">Access pre-negotiated inventory from dealer networks across the Tri-State area with zero hidden fees or dealer markups.</p>
          </div>
          <div class="p-4 rounded-xl bg-background/50 border border-border">
            <h3 class="font-bold text-foreground mb-1">True $0 Down Payment</h3>
            <p class="text-muted-foreground">Customize your lease with zero capital reduction down payment. Pay only upfront taxes and fees at signing.</p>
          </div>
          <div class="p-4 rounded-xl bg-background/50 border border-border">
            <h3 class="font-bold text-foreground mb-1">Doorstep Concierge Delivery</h3>
            <p class="text-muted-foreground">Skip the dealership floor. We handle paperwork digitally and deliver your new ${escapeHtml(modelName)} directly to your home or office.</p>
          </div>
          <div class="p-4 rounded-xl bg-background/50 border border-border">
            <h3 class="font-bold text-foreground mb-1">Trade-In Equity Extraction</h3>
            <p class="text-muted-foreground">Roll positive lease equity from your existing car directly into your new ${escapeHtml(modelName)} lease or receive a cash check.</p>
          </div>
        </div>
      </div>

      <div class="p-6 rounded-2xl border border-border bg-card mb-8">
        <h2 class="text-xl font-bold mb-4">Frequently Asked Questions</h2>
        <div class="space-y-4 text-sm text-muted-foreground">
          <div>
            <h3 class="font-semibold text-foreground mb-1">Can I lease a ${escapeHtml(modelName)} with $0 down?</h3>
            <p>Yes. Capital Motor Cars offers true $0 down lease options on the ${escapeHtml(modelName)}. You only cover initial drive-off fees such as registration, first month payment, and bank acquisition fees.</p>
          </div>
          <div>
            <h3 class="font-semibold text-foreground mb-1">How does leasing through an auto broker work?</h3>
            <p>As an independent auto broker with over 30 years of industry experience, Capital Motor Cars negotiates directly with authorized manufacturer dealer networks on your behalf to secure wholesale rates.</p>
          </div>
          <div>
            <h3 class="font-semibold text-foreground mb-1">Can I trade in my existing lease early?</h3>
            <p>Yes. We appraise your current vehicle, calculate positive equity or payoff amounts, and manage the entire lease-return or trade-in process on your behalf.</p>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-4">
        <a href="/contact" class="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold">Request a ${escapeHtml(modelName)} Quote</a>
        <a href="tel:+12015095555" class="inline-block px-6 py-3 rounded-xl border border-border text-foreground font-bold hover:bg-accent/10">Call (201) 509-5555</a>
      </div>
    </section>
  </main>
</div>`;

    routeSchemaJson = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Product",
          "@id": `${canonicalUrl}#product`,
          "name": `${modelName} Lease`,
          "description": description,
          "brand": {
            "@type": "Brand",
            "name": brandName
          },
          "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "USD",
            "price": "0",
            "offerCount": "1",
            "seller": {
              "@id": "https://www.capitalmotorcars.com/#organization"
            },
            "availability": "https://schema.org/InStock",
            "url": canonicalUrl
          }
        },
        {
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          "mainEntity": [
            {
              "@type": "Question",
              "name": `Can I lease a ${modelName} with $0 down?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `Yes. Capital Motor Cars offers true $0 down lease options on the ${modelName}. You only cover initial drive-off fees such as registration, first month payment, and bank acquisition fees.`
              }
            },
            {
              "@type": "Question",
              "name": "How does leasing through an auto broker work?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "As an independent auto broker with over 30 years of industry experience, Capital Motor Cars negotiates directly with authorized manufacturer dealer networks on your behalf to secure wholesale rates."
              }
            },
            {
              "@type": "Question",
              "name": "Can I trade in my existing lease early?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We appraise your current vehicle, calculate positive equity or payoff amounts, and manage the entire lease-return or trade-in process on your behalf."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.capitalmotorcars.com/" },
            { "@type": "ListItem", "position": 2, "name": "Vehicles", "item": "https://www.capitalmotorcars.com/brands" },
            { "@type": "ListItem", "position": 3, "name": modelName, "item": canonicalUrl }
          ]
        }
      ]
    };
  } else if (routePath === "quiz") {
    semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <section class="max-w-4xl mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-muted-foreground mb-4">
        <a href="/" class="hover:underline">Home</a> &gt; <span>Car Lease Quiz</span>
      </nav>
      <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">${escapeHtml(title)}</h1>
      <p class="text-lg text-muted-foreground leading-relaxed mb-8">${escapeHtml(description)}</p>
      <div class="p-6 rounded-2xl border border-accent/20 bg-card mb-8">
        <h2 class="text-xl font-bold mb-3">Find Your Ideal Car Lease in Under 2 Minutes</h2>
        <p class="text-muted-foreground leading-relaxed mb-4">Our interactive quiz matches your specific budget, preferred body style (SUV, Sedan, Electric, Hybrid, Truck, Luxury), annual mileage, and desired upfront payment with pre-negotiated wholesale lease specials available across New Jersey.</p>
        <ul class="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>Customized recommendations from 30+ auto manufacturers</li>
          <li>Accurate monthly budget estimates with true $0 down options</li>
          <li>Direct access to fleet concierge pricing with zero retail markup</li>
        </ul>
      </div>
      <p><a href="/quiz" class="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold">Start Car Lease Quiz</a> or call <a href="tel:+12015095555" class="font-bold">(201) 509-5555</a></p>
    </section>
  </main>
</div>`;

    routeSchemaJson = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "@id": `${canonicalUrl}#app`,
          "name": "Capital Motor Cars Lease Matchmaker Quiz",
          "applicationCategory": "AutomotiveApplication",
          "description": description,
          "operatingSystem": "All",
          "provider": { "@id": "https://www.capitalmotorcars.com/#organization" },
          "url": canonicalUrl
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.capitalmotorcars.com/" },
            { "@type": "ListItem", "position": 2, "name": "Car Lease Quiz", "item": canonicalUrl }
          ]
        }
      ]
    };
  } else {
    const pageHeading = routePath === ""
      ? "New Jersey & New York Car Leasing Concierge"
      : (curatedMeta[routePath]?.title || formatSlugToTitle(routePath));
    semanticBody = `
<div id="root">
  <main class="min-h-screen bg-background text-foreground">
    <section class="max-w-4xl mx-auto px-4 py-12">
      ${routePath ? `<nav aria-label="Breadcrumb" class="text-sm text-muted-foreground mb-4">
        <a href="/" class="hover:underline">Home</a> &gt; <span>${escapeHtml(formatSlugToTitle(routePath))}</span>
      </nav>` : ""}
      <h1 class="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">${escapeHtml(pageHeading)}</h1>
      <p class="text-lg text-muted-foreground leading-relaxed mb-8">${escapeHtml(description)}</p>
      <div class="p-6 rounded-2xl border border-accent/20 bg-card mb-8">
        <h2 class="text-xl font-bold mb-3">Why Lease with Capital Motor Cars</h2>
        <ul class="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>Pre-negotiated wholesale fleet pricing across NJ, NY, and PA</li>
          <li>Direct captive bank buy-rates with zero dealer markups</li>
          <li>True $0 down payment options and free doorstep delivery</li>
          <li>5.0-star rating across 780+ verified Google reviews</li>
        </ul>
      </div>
      <div class="flex flex-wrap gap-4">
        <a href="/car-lease-deals-new-jersey" class="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold">Explore NJ Lease Deals</a>
        <a href="/contact" class="inline-block px-6 py-3 rounded-xl border border-border text-foreground font-bold">Schedule a Call</a>
        <a href="tel:+12015095555" class="inline-block px-6 py-3 font-bold text-accent">(201) 509-5555</a>
      </div>
    </section>
  </main>
</div>`;

    if (routePath) {
      routeSchemaJson = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.capitalmotorcars.com/" },
              { "@type": "ListItem", "position": 2, "name": formatSlugToTitle(routePath), "item": canonicalUrl }
            ]
          }
        ]
      };
    }
  }

  // Inject robots noindex for low-intent repair/maintenance bloat
  if (LOW_INTENT_NOINDEX_SLUGS.has(routePath)) {
    pageHtml = pageHtml.replace(/<\/head>/i, `  <meta name="robots" content="noindex, follow">\n</head>`);
  }

  // Inject semantic body into <div id="root">
  if (semanticBody) {
    pageHtml = pageHtml.replace(/<div id=["']root["']><\/div>/i, semanticBody.trim());
  }

  // Inject route-specific JSON-LD into <head>
  if (routeSchemaJson) {
    const schemaTag = `\n  <script type="application/ld+json">\n${JSON.stringify(routeSchemaJson, null, 2)}\n  </script>\n</head>`;
    pageHtml = pageHtml.replace(/<\/head>/i, schemaTag);
  }

  // Inject alternate markdown link for blogs and write markdown mirror
  if (isBlog && blogData) {
    const mdTag = `  <link rel="alternate" type="text/markdown" href="${canonicalUrl}.md" title="Markdown Content" />\n</head>`;
    pageHtml = pageHtml.replace(/<\/head>/i, mdTag);

    const mdContent = `---
title: "${(blogData.title || "").replace(/"/g, '\\"')}"
description: "${(blogData.seo_description || blogData.excerpt || "").replace(/"/g, '\\"')}"
canonical: "${canonicalUrl}"
author: "Christopher Amico"
published: "${blogData.published_at || blogData.created_at || "2026-08-01"}"
updated: "${blogData.updated_at || "2026-10-08"}"
---

# ${blogData.title}

> **Quick Summary & Key Takeaways:** ${blogData.excerpt || blogData.seo_description || ""}

${blogData.content}

---
*Published by [Capital Motor Cars](https://www.capitalmotorcars.com) - 251 Morris Ave, Springfield Township, NJ 07081. Phone: (201) 509-5555*
`;
    // Write both at root dist/slug.md and in targetDir/index.md
    fs.writeFileSync(path.join(distDir, `${blogData.slug}.md`), mdContent, "utf-8");
    fs.writeFileSync(path.join(targetDir, "index.md"), mdContent, "utf-8");
  }

  fs.writeFileSync(path.join(targetDir, "index.html"), pageHtml, "utf-8");
  generatedCount++;
}

console.log(`✅ Statically pre-rendered HTML snapshots & semantic content for ALL ${generatedCount} URLs from sitemap in dist/.`);
