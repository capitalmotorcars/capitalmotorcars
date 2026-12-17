import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { JsonLd, createWebPageSchema } from '@/components/JsonLd';
import { ServiceHero } from '@/components/services/ServiceHero';
import { TrustStatsBar } from '@/components/shared/TrustStatsBar';
import { ContactForm } from '@/components/forms/ContactForm';
import { Phone, ArrowRight, ShieldCheck, CheckCircle2, Zap, Landmark, BadgeDollarSign } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function VolkswagenBrandPage() {
  return (
    <Layout>
      <SEO
        title="2026 Volkswagen Lease Deals NJ & NY | Zero Down Specials"
        description="Lease a 2026 Volkswagen in NJ & NY - Tiguan, Atlas, Jetta, and ID.4 zero down specials. German engineering for everyone at broker pricing."
        seoKeywords={['2026 Volkswagen lease deals NJ', 'Volkswagen lease specials NY', 'zero down Volkswagen lease', 'Volkswagen broker NJ']}
        ogImage="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Blue_VW_Jetta_TDI_Cup_Edition_fr_LA_Auto_Show_2009.jpg/1280px-Blue_VW_Jetta_TDI_Cup_Edition_fr_LA_Auto_Show_2009.jpg"
        canonicalPath="/brand/volkswagen"
      />
      <JsonLd data={[
        createWebPageSchema({
          name: "Volkswagen Lease Deals NJ & NY",
          description: "Affordable Volkswagen leasing broker in New Jersey offering aggressive specials.",
          url: "https://www.capitalmotorcars.com/brand/volkswagen"
        })
      ]} />

      {/* Section 1: Hero */}
      <ServiceHero
        badge="Best Value"
        title="2026 Volkswagen Lease Deals"
        highlightedTitle=""
        subtitle="Lease a 2026 Volkswagen in NJ & NY - Tiguan, Atlas, Jetta, and ID.4 zero down specials. German engineering for everyone at broker pricing."
        heroImage="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Blue_VW_Jetta_TDI_Cup_Edition_fr_LA_Auto_Show_2009.jpg/1280px-Blue_VW_Jetta_TDI_Cup_Edition_fr_LA_Auto_Show_2009.jpg"
        primaryAction={{ label: "View SUVs", href: "/vehicles/suv" }}
        secondaryAction={{ label: "Call Us", href: "tel:+12015095555", icon: Phone }}
      />
      
      {/* Section 2: Trust Stats */}
      <TrustStatsBar />

      {/* Section 3: Intro & Benefits */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-4">Das Auto - German Engineering for All</h2>
            <p className="text-lg text-muted-foreground">Volkswagen democratizes German engineering - providing precision-built vehicles with sophisticated chassis dynamics at approachable prices. The Tiguan, Atlas, and ID.4 electric offer class-leading interior quality and driving refinement for NJ & NY drivers on any budget.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-card border border-border/50 text-center flex flex-col items-center hover:border-accent transition-colors">
              <ShieldCheck className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-4">MQB Platform Excellence</h3>
              <p className="text-muted-foreground">Volkswagen's Modular Transverse Matrix platform underpins everything from the Jetta to the Tiguan - delivering consistent German chassis sophistication across the lineup.</p>
            </div>
            <div className="p-8 rounded-3xl bg-card border border-border/50 text-center flex flex-col items-center hover:border-accent transition-colors">
              <Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-4">Premium Interior Quality</h3>
              <p className="text-muted-foreground">VW's interiors consistently outclass competitors at the same price point - soft-touch materials, solid assembly, and logical layouts set the standard.</p>
            </div>
            <div className="p-8 rounded-3xl bg-card border border-border/50 text-center flex flex-col items-center hover:border-accent transition-colors">
              <CheckCircle2 className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-4">IQ.DRIVE Assist</h3>
              <p className="text-muted-foreground">VW's Travel Assist system combines Adaptive Cruise Control with Lane Centering for hands-on highway assistance across all current models.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Brand Heritage & Tech */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="aspect-video rounded-3xl overflow-hidden bg-muted">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Blue_VW_Jetta_TDI_Cup_Edition_fr_LA_Auto_Show_2009.jpg/1280px-Blue_VW_Jetta_TDI_Cup_Edition_fr_LA_Auto_Show_2009.jpg" alt="Volkswagen Heritage" className="w-full h-full object-cover"  loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-bold mb-6">
                <Landmark className="w-4 h-4" />
                Brand Heritage
              </div>
              <h2 className="text-3xl font-black uppercase mb-6">The <span className="text-accent italic">Volkswagen</span> Legacy</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Volkswagen was founded in 1937 in Germany with the mission of creating a 'people's car' (Volkswagen in German). Ferdinand Porsche designed the original Beetle - which became the world's best-selling car of all time with 21.5 million units produced. The Golf, launched in 1974, created the modern compact hatchback segment. Today, VW's ID.4 and ID.Buzz electric vehicles lead the brand's global electrification push.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Models */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black uppercase mb-4">Popular Volkswagen <span className="text-accent italic">Models</span></h2>
            <p className="text-muted-foreground">Explore our most requested vehicle categories for Volkswagen.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-card border border-border/50 text-center hover:border-accent transition-colors">
              <h3 className="text-xl font-bold mb-4">Volkswagen SUVs</h3>
              <p className="text-muted-foreground mb-6">Spacious, capable, and commanding. The perfect choice for families and adventure seekers.</p>
              <Link to="/vehicles/suv" className="text-accent font-bold hover:underline flex items-center justify-center gap-2">Lease Specials <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="p-8 rounded-3xl bg-card border border-border/50 text-center hover:border-accent transition-colors">
              <h3 className="text-xl font-bold mb-4">Volkswagen Sedans</h3>
              <p className="text-muted-foreground mb-6">Sleek, efficient, and comfortable. Ideal for daily commuting and city driving.</p>
              <Link to="/vehicles/sedan" className="text-accent font-bold hover:underline flex items-center justify-center gap-2">Lease Specials <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="p-8 rounded-3xl bg-card border border-border/50 text-center hover:border-accent transition-colors">
              <h3 className="text-xl font-bold mb-4">Volkswagen Trucks/Crossovers</h3>
              <p className="text-muted-foreground mb-6">Versatile and robust vehicles designed for utility and everyday practicality.</p>
              <Link to="/vehicles/truck" className="text-accent font-bold hover:underline flex items-center justify-center gap-2">Lease Specials <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Lease Vs Buy */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-card rounded-[2.5rem] p-8 md:p-12 border border-border/50 shadow-lg text-center relative overflow-hidden">
            <div className="absolute -right-8 -top-8 text-accent/5">
              <BadgeDollarSign className="w-64 h-64" />
            </div>
            <h2 className="text-3xl font-black uppercase mb-6 relative z-10">Why Lease a Volkswagen?</h2>
            <p className="text-xl text-muted-foreground relative z-10 leading-relaxed">
              Volkswagen Credit offers competitive lease structures on the Tiguan and Atlas in particular, with frequent zero-down specials. The ID.4 EV qualifies for the $7,500 federal EV credit on leases, making it exceptional value. VW's strong residual values on crossovers enable genuinely affordable German lease payments.
            </p>
          </div>
        </div>
      </section>

      {/* Section 7: FAQs */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black uppercase mb-4">Volkswagen Leasing <span className="text-accent italic">FAQ</span></h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            
            <AccordionItem value="item-1" className="bg-card mb-4 rounded-xl px-6 border-none">
              <AccordionTrigger className="text-lg font-bold hover:no-underline hover:text-accent">
                Is the VW Tiguan good for NJ families?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                The Tiguan offers 3-row optional seating (7 passengers), a large panoramic sunroof, and class-leading rear seat legroom - making it one of the best compact SUV values for NJ families.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2" className="bg-card mb-4 rounded-xl px-6 border-none">
              <AccordionTrigger className="text-lg font-bold hover:no-underline hover:text-accent">
                Does the VW ID.4 qualify for EV tax credits?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Yes - the ID.4 qualifies for the full $7,500 federal EV credit applied directly to your lease, significantly reducing monthly payments on this capable 250-mile range electric SUV.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3" className="bg-card mb-4 rounded-xl px-6 border-none">
              <AccordionTrigger className="text-lg font-bold hover:no-underline hover:text-accent">
                How does VW quality compare to Honda and Toyota?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                VW interiors typically feel more premium than Honda or Toyota at the same price point. Reliability has improved dramatically on post-2016 models, with recent JD Power scores approaching Japanese levels.
              </AccordionContent>
            </AccordionItem>
            
          </Accordion>
        </div>
      </section>

      {/* Section 8: Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-4">How to Lease a <span className="text-accent italic">Volkswagen</span></h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Choose Your Model', desc: 'Select your preferred Volkswagen model and trim.' },
              { step: '2', title: 'Get a Quote', desc: 'We negotiate the lowest money factor for you.' },
              { step: '3', title: 'Credit Approval', desc: 'Fast, secure credit application process.' },
              { step: '4', title: 'Free Delivery', desc: 'Your new Volkswagen delivered to your door.' },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-card border border-border/50 relative overflow-hidden group hover:border-accent transition-all">
                <span className="absolute -right-4 -bottom-4 text-8xl font-black text-muted/20 group-hover:text-accent/10 transition-colors pointer-events-none">{item.step}</span>
                <h3 className="text-lg font-bold mb-2 relative z-10">{item.title}</h3>
                <p className="text-sm text-muted-foreground relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: CTA Form */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="glass-card-theme form-card-theme p-8 rounded-[2.5rem]">
            <h2 className="text-2xl font-black uppercase mb-6 text-center">Request a Volkswagen Quote</h2>
            <ContactForm source="Volkswagen Landing Page" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
