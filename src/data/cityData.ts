/**
 * Unique city-specific data for programmatic SEO pages.
 * Each entry provides genuinely unique local context so Google
 * does not classify these pages as thin/duplicate content.
 */

export interface CityData {
  /** 2-3 sentence unique intro about this city and leasing context */
  intro: string;
  /** One sentence about local commute / driving patterns */
  driveContext: string;
  /** Nearby cities / towns this location serves */
  nearbyCities: string[];
  /** Local market note - something specific to this area */
  marketNote: string;
  /** County this city belongs to */
  county: string;
}

export const CITY_DATA: Record<string, CityData> = {
  paramus: {
    intro:
      'Paramus is Bergen County\'s automotive capital - home to one of the highest concentrations of luxury car dealerships in the entire Northeast, clustered along Route 17 and Route 4. Residents here are sophisticated car shoppers who know the market, which is exactly why so many turn to an independent auto broker to cut through dealer markup.',
    driveContext:
      'Most Paramus drivers commute toward Manhattan via the George Washington Bridge, the Garden State Parkway, or I-80, making fuel-efficient luxury leases like the BMW 5 Series and Mercedes E-Class especially popular.',
    nearbyCities: ['Ridgewood', 'Hackensack', 'Ramsey', 'Mahwah', 'Saddle Brook', 'Fair Lawn', 'Elmwood Park'],
    marketNote:
      'Bergen County has no Sunday sales tax exemption, but as a broker we structure your capitalized cost to minimize the taxable base on every lease - a detail most dealerships never mention.',
    county: 'Bergen County',
  },

  hoboken: {
    intro:
      'Hoboken is one of New Jersey\'s most densely populated cities and a magnet for high-earning Manhattan commuters who want the best of both worlds - urban convenience with suburban access to luxury vehicles. With a median household income well above the national average, Hoboken residents consistently rank among the top lessees of European luxury brands in Hudson County.',
    driveContext:
      'Hoboken drivers typically use the Lincoln Tunnel or Holland Tunnel for NYC commutes, and many prefer compact luxury sedans and crossovers that navigate tight city parking while still delivering a premium feel on the highway.',
    nearbyCities: ['Jersey City', 'Weehawken', 'Union City', 'Secaucus', 'Bayonne', 'Kearny'],
    marketNote:
      'Street parking in Hoboken is limited, so many clients here prioritize vehicles with parking sensors, 360-degree cameras, and tight turning radii - options we factor into our lease package recommendations at no extra consultation fee.',
    county: 'Hudson County',
  },

  'jersey-city': {
    intro:
      'Jersey City is New Jersey\'s fastest-growing urban center and home to a booming population of finance professionals, tech workers, and young families relocating from Manhattan. The Newport and Grove Street neighborhoods in particular have seen an explosion of luxury residential buildings, driving strong demand for premium vehicle leases from residents who want convenience without the NYC price tag.',
    driveContext:
      'Jersey City commuters split between PATH trains for daily work trips and personal vehicles for weekend use - making low-mileage lease structures with 10,000 miles per year a particularly cost-effective choice for this market.',
    nearbyCities: ['Hoboken', 'Bayonne', 'Kearny', 'Harrison', 'Newark', 'Secaucus'],
    marketNote:
      'Jersey City\'s revitalized waterfront area and ongoing development means delivery addresses change frequently - we accommodate new building deliveries including doorman buildings and parking garage drop-offs at no extra charge.',
    county: 'Hudson County',
  },

  edgewater: {
    intro:
      'Edgewater sits directly on the Hudson River waterfront with stunning Manhattan skyline views and a residential profile that skews heavily toward affluent professionals and families who relocated from New York City. The city\'s luxury condo towers and townhouse communities house some of Bergen County\'s highest per-capita income earners, creating a consistent, year-round demand for premium vehicle leases.',
    driveContext:
      'Edgewater residents primarily use the George Washington Bridge or the Hudson-Bergen Light Rail for Manhattan access, and weekend drives along the Palisades Interstate Parkway make performance-oriented leases like the Porsche Cayenne and BMW X5 especially popular here.',
    nearbyCities: ['Fort Lee', 'Englewood Cliffs', 'Cliffside Park', 'Fairview', 'Ridgefield', 'Leonia'],
    marketNote:
      'Many Edgewater residential buildings have underground parking with height restrictions - we verify vehicle clearance requirements before delivery so there are never any surprises on your move-in day.',
    county: 'Bergen County',
  },

  'short-hills': {
    intro:
      'Short Hills consistently ranks among the wealthiest communities in New Jersey with one of the highest median household incomes in the entire country. The Millburn-Short Hills area is known for its top-rated schools, executive estates, and a resident profile that includes C-suite professionals, surgeons, and attorneys - people who demand the best and have zero tolerance for wasted time at a dealership.',
    driveContext:
      'Short Hills is positioned along the Morris and Essex Turnpike corridor with easy access to I-78 and the Garden State Parkway, making it ideal for commuters heading to Newark, Manhattan, or the Route 22 business corridor - all popular routes for executive sedans and premium SUVs.',
    nearbyCities: ['Millburn', 'Summit', 'Livingston', 'Chatham', 'Madison', 'Florham Park'],
    marketNote:
      'Short Hills clients typically request fully-optioned vehicles with advanced driver assistance packages. We source these configurations from our dealer network across NJ, CT, and NY - not just what\'s on the local lot - ensuring you get exactly what you want.',
    county: 'Essex County',
  },

  'fort-lee': {
    intro:
      'Fort Lee is a vibrant Bergen County community directly at the foot of the George Washington Bridge, making it one of New Jersey\'s most strategically located suburbs for Manhattan commuters. With a large and affluent Korean-American population alongside a growing luxury residential market, Fort Lee has one of the highest per-capita luxury vehicle lease rates in the entire state.',
    driveContext:
      'The George Washington Bridge is Fort Lee\'s gateway to Manhattan, but Route 9W and the Palisades Parkway are equally popular for leisure drives - a blend that makes European luxury crossovers and sedans the dominant segment in this market.',
    nearbyCities: ['Edgewater', 'Englewood', 'Leonia', 'Palisades Park', 'Cliffside Park', 'Englewood Cliffs'],
    marketNote:
      'Fort Lee has a high concentration of residents who previously leased in South Korea and are familiar with transparent broker pricing models - they appreciate our buy-rate money factor approach and often refer family and friends after their first lease.',
    county: 'Bergen County',
  },

  englewood: {
    intro:
      'Englewood is a diverse and affluent Bergen County city with a thriving arts scene, excellent school districts, and a strong residential demand for premium vehicles. Home to professionals, entertainers, and executives, Englewood\'s proximity to Manhattan and its leafy residential streets make it one of Bergen County\'s most sought-after lease markets.',
    driveContext:
      'Englewood commuters use the George Washington Bridge and Palisades Parkway regularly, with many heading toward Midtown Manhattan or the Route 9/17 business corridors - routes where the ride quality of luxury sedans and SUVs genuinely matters day-to-day.',
    nearbyCities: ['Tenafly', 'Bergenfield', 'Teaneck', 'Leonia', 'Fort Lee', 'Hackensack'],
    marketNote:
      'Englewood\'s proximity to multiple luxury dealerships on Route 17 can actually work against consumers - competing dealers use proximity as a pressure tactic. Our remote broker model removes you from that environment entirely.',
    county: 'Bergen County',
  },

  montclair: {
    intro:
      'Montclair is Essex County\'s cultural and intellectual hub - a walkable, transit-connected community known for its Victorian architecture, progressive values, and a resident base of artists, academics, attorneys, and media professionals who commute to NYC via NJ Transit. The town\'s strong environmental consciousness has driven particularly high demand for hybrid and electric vehicle leases alongside traditional luxury brands.',
    driveContext:
      'Montclair has excellent NJ Transit rail service on the Montclair-Boonton Line, meaning many residents use their vehicle primarily for local errands and weekend trips rather than daily commuting - making low-mileage lease structures ideal and potentially saving hundreds over a 36-month term.',
    nearbyCities: ['Bloomfield', 'Glen Ridge', 'Verona', 'West Orange', 'Cedar Grove', 'Clifton'],
    marketNote:
      'Montclair\'s charging infrastructure has expanded significantly, and we are seeing strong demand here for the BMW iX, Mercedes EQS, and Genesis Electrified G80 - EVs we can lease at wholesale pricing with the same broker process as any traditional model.',
    county: 'Essex County',
  },

  ridgewood: {
    intro:
      'Ridgewood is one of Bergen County\'s most desirable and prestigious communities, consistently ranked among New Jersey\'s top places to live. Its charming downtown, top-rated public schools, and executive residential neighborhoods attract a high concentration of finance and legal professionals who commute to Manhattan - and who expect the same level of service from their auto broker as they do from their financial advisor.',
    driveContext:
      'Ridgewood commuters primarily travel via NJ Transit\'s Main Line to Midtown Manhattan, using personal vehicles for local use and family activities - a usage pattern that pairs well with spacious luxury SUV leases like the Mercedes GLE, BMW X5, or Lexus RX.',
    nearbyCities: ['Paramus', 'Wyckoff', 'Glen Rock', 'Ho-Ho-Kus', 'Midland Park', 'Fair Lawn'],
    marketNote:
      'Ridgewood\'s downtown parking is extremely limited and competitive - many residents prefer SUVs with 360-degree parking cameras. We always flag available driver-assistance packages when pulling quotes so you\'re not discovering features after signing.',
    county: 'Bergen County',
  },

  'cherry-hill': {
    intro:
      'Cherry Hill is South Jersey\'s commercial and residential centerpiece - a sprawling township in Camden County with over 70,000 residents, strong retail infrastructure, and a steady base of professionals, medical workers, and families who rely on personal vehicles for virtually every trip. Its position at the intersection of I-295, the NJ Turnpike, and Route 70 makes it one of the most car-dependent communities in the state.',
    driveContext:
      'Cherry Hill residents frequently commute to Philadelphia across the Ben Franklin or Walt Whitman bridges, making fuel efficiency and comfort critical factors in their lease decisions - a balance that European luxury brands and Japanese premium marques both deliver effectively.',
    nearbyCities: ['Voorhees', 'Marlton', 'Moorestown', 'Haddonfield', 'Collingswood', 'Pennsauken'],
    marketNote:
      'South Jersey has historically had fewer premium auto brokers than North Jersey, which means Cherry Hill clients often encounter sticker-price dealer quotes. We bring North Jersey broker pricing - typically $40-$100 per month lower - directly to your door in Cherry Hill.',
    county: 'Camden County',
  },

  princeton: {
    intro:
      'Princeton is one of New Jersey\'s most intellectually distinguished communities, home to Princeton University, world-class research institutions, and a highly educated resident base of professors, researchers, executives, and entrepreneurs. The town\'s global outlook and appreciation for engineering excellence translates into particularly strong demand for German luxury brands and innovative electric vehicle programs.',
    driveContext:
      'Princeton sits at the crossroads of Route 1 and US-206 with easy access to I-95 and the NJ Turnpike, making it a natural hub for professionals commuting to Philadelphia, Newark, or New York - distances where a comfortable, tech-laden lease vehicle genuinely improves quality of life.',
    nearbyCities: ['West Windsor', 'Plainsboro', 'Lawrence', 'Montgomery', 'Hopewell', 'Rocky Hill'],
    marketNote:
      'Princeton\'s international academic community includes a high proportion of residents who hold foreign driver\'s licenses or have limited US credit history - situations we routinely navigate with manufacturer captive finance arms to secure lease approvals.',
    county: 'Mercer County',
  },

  morristown: {
    intro:
      'Morristown is Morris County\'s thriving county seat and one of New Jersey\'s most historic downtown districts, now home to a rapidly growing population of young professionals, pharmaceutical executives, and legal professionals attracted by its revitalized urban core and excellent transit connections to Manhattan. The Morristown area is consistently one of the strongest luxury vehicle lease markets outside of Bergen County.',
    driveContext:
      'Morristown has excellent NJ Transit rail service on the Morris & Essex Line, but the surrounding township and county roads demand a versatile vehicle - making all-wheel-drive luxury crossovers and SUVs the dominant segment for clients in this market.',
    nearbyCities: ['Madison', 'Chatham', 'Florham Park', 'Parsippany', 'Whippany', 'Convent Station'],
    marketNote:
      'Morris County\'s pharmaceutical corridor along I-287 and Route 24 means many Morristown clients use their leased vehicle for regional business travel - a use case where we often recommend slightly higher mileage allowances to avoid costly overage charges at lease-end.',
    county: 'Morris County',
  },

  alpine: {
    intro:
      'Alpine is one of the most exclusive and expensive zip codes in the entire United States - a private, wooded enclave in Bergen County where estates regularly sell for tens of millions of dollars. Home to entertainers, athletes, hedge fund managers, and corporate executives, Alpine residents demand absolute discretion, white-glove service, and access to the finest vehicles money can lease - delivered without the indignity of sitting in a dealership.',
    driveContext:
      'Alpine\'s winding, picturesque roads along the Palisades connect residents to the Garden State Parkway and George Washington Bridge, making performance-oriented leases - Porsche, BMW M-Series, and Range Rover - especially popular among this clientele.',
    nearbyCities: ['Saddle River', 'Rockleigh', 'Tenafly', 'Cresskill', 'Demarest', 'Closter'],
    marketNote:
      'Alpine clients often lease multiple vehicles simultaneously for different family members. We manage fleet-level lease portfolios with coordinated return and renewal schedules - treating your household\'s vehicles as a single, optimized account.',
    county: 'Bergen County',
  },

  'saddle-river': {
    intro:
      'Saddle River is one of Bergen County\'s most prestigious and private communities - a low-density borough of grand estates and luxury residences where privacy is paramount and the standard of living is exceptional. With one of the highest per-capita incomes in New Jersey, Saddle River residents expect bespoke service and access to premium vehicle options that most dealerships cannot readily source from their own inventory.',
    driveContext:
      'Saddle River\'s rural character means residents rely entirely on personal vehicles for daily needs, with regular trips along Route 17 or I-287 - making ride quality, interior technology, and cargo capacity the top priorities for lease decisions in this community.',
    nearbyCities: ['Upper Saddle River', 'Allendale', 'Ho-Ho-Kus', 'Ramsey', 'Wyckoff', 'Mahwah'],
    marketNote:
      'We regularly source rare configurations and specific color combinations for Saddle River clients - including factory-order vehicles from dealer allocations that never appear on any lot - delivered directly to gated communities and private driveways.',
    county: 'Bergen County',
  },

  tenafly: {
    intro:
      'Tenafly is a distinguished Bergen County borough known for exceptional public schools, tree-lined streets, and an affluent, internationally diverse community of professionals and executives. Consistently ranked among New Jersey\'s best places to raise a family, Tenafly attracts residents who value quality in every aspect of life - including the vehicle they drive, and the process they use to acquire it.',
    driveContext:
      'Tenafly\'s convenient position near the Palisades Parkway and Route 9W provides easy access to the George Washington Bridge and Manhattan, with most residents using mid-size luxury crossovers and sedans that balance family practicality with a premium daily commute experience.',
    nearbyCities: ['Englewood', 'Alpine', 'Cresskill', 'Demarest', 'Haworth', 'Closter'],
    marketNote:
      'Tenafly has a notable concentration of residents with connections to the Korean and Israeli business communities - groups that have historically been underserved by dealerships and who respond strongly to our transparent, broker-direct pricing model.',
    county: 'Bergen County',
  },

  westfield: {
    intro:
      'Westfield is Union County\'s premier residential destination - a vibrant downtown borough with exceptional schools, a thriving retail district, and a commuter-friendly NJ Transit connection to Penn Station that makes it one of the most coveted addresses in the entire New York metropolitan area. The town\'s executive residential base generates consistent, year-round demand for luxury lease vehicles from clients who value time and transparency above all else.',
    driveContext:
      'Westfield residents commute to Manhattan via NJ Transit\'s Raritan Valley Line, using personal vehicles primarily for family, local, and weekend use - a pattern that pairs well with comfortable, feature-rich crossover and SUV leases in the 10,000 to 12,000 mile per year range.',
    nearbyCities: ['Cranford', 'Scotch Plains', 'Fanwood', 'Mountainside', 'Garwood', 'Clark'],
    marketNote:
      'Westfield\'s downtown parking lots near the train station fill up quickly, and many residents park in private garages - we always confirm vehicle dimensions against your parking constraints before signing any paperwork.',
    county: 'Union County',
  },

  summit: {
    intro:
      'Summit is one of Union County\'s most prestigious and walkable communities - a hilltop city with a charming downtown, excellent schools, and a resident profile dominated by financial services executives, attorneys, and medical professionals who commute to Manhattan via NJ Transit\'s Morris & Essex Line. Summit consistently ranks as one of the most affluent and livable cities in New Jersey.',
    driveContext:
      'Summit\'s position on the Morris and Essex rail line means vehicle usage is often concentrated on weekends and family activities rather than daily commuting - making lower-mileage lease structures particularly cost-effective for Summit drivers who want a luxury vehicle without paying for miles they won\'t use.',
    nearbyCities: ['Chatham', 'New Providence', 'Berkeley Heights', 'Millburn', 'Short Hills', 'Springfield'],
    marketNote:
      'Summit clients frequently trade between Audi, BMW, and Mercedes-Benz on three-year lease cycles, and we maintain relationship history for returning clients - knowing exactly what you drove last and proactively alerting you to better current programs before your return date.',
    county: 'Union County',
  },

  marlton: {
    intro:
      'Marlton is one of Burlington County\'s most populated and rapidly growing communities - a family-friendly suburban hub along Route 73 with excellent schools, strong retail amenities, and a diverse population of professionals, tradespeople, and families who depend on personal vehicles for every aspect of daily life. Its position at the heart of South Jersey makes it a natural center of gravity for the Burlington County lease market.',
    driveContext:
      'Marlton residents travel regularly on Route 73, I-295, and the NJ Turnpike for both work and leisure - commutes that make mid-size sedans and crossovers with strong fuel economy and technology packages the most requested lease categories in this market.',
    nearbyCities: ['Voorhees', 'Moorestown', 'Mount Laurel', 'Medford', 'Evesham', 'Cherry Hill'],
    marketNote:
      'South Jersey has historically had fewer independent auto brokers than North Jersey - most Marlton residents have only ever experienced dealership-direct pricing. Our broker model typically saves them $40 to $80 per month compared to what they were previously paying.',
    county: 'Burlington County',
  },

  moorestown: {
    intro:
      'Moorestown is consistently ranked among the best places to live in the United States - a historic Burlington County township with stunning architecture, top-rated schools, and one of New Jersey\'s most established communities of old-money wealth and new executive residents. The town\'s emphasis on quality and community makes it a natural fit for an auto broker model that prioritizes integrity and long-term client relationships over one-time transactions.',
    driveContext:
      'Moorestown\'s quiet residential streets and proximity to I-295 and Route 38 mean residents use personal vehicles for essentially everything - making comprehensive warranty coverage, reliability, and dealer-network support important factors in lease brand selection here.',
    nearbyCities: ['Mount Holly', 'Maple Shade', 'Hainesport', 'Delran', 'Cherry Hill', 'Marlton'],
    marketNote:
      'Moorestown\'s historic community culture means word-of-mouth referrals are our strongest marketing channel here - a single satisfied client often brings three or four neighbors to us within the same lease cycle.',
    county: 'Burlington County',
  },

  haddonfield: {
    intro:
      'Haddonfield is one of South Jersey\'s most historic and charming boroughs - a walkable, Victorian downtown community in Camden County with exceptional schools, independent boutiques, and a resident base of lawyers, physicians, and creative professionals who appreciate quality craftsmanship and personal service. Haddonfield\'s PATCO Speedline connection to Philadelphia makes it a sought-after address for city professionals who want suburban character.',
    driveContext:
      'Haddonfield residents often walk or bike for local errands but rely heavily on personal vehicles for regional access - commuting to Camden, Philadelphia, or Cherry Hill - making versatile mid-size crossovers and refined sedans the most popular lease categories here.',
    nearbyCities: ['Collingswood', 'Merchantville', 'Cherry Hill', 'Voorhees', 'Barrington', 'Audubon'],
    marketNote:
      'Haddonfield\'s historic downtown has narrow streets and limited parking - many residents here specifically request compact crossovers or sedans with excellent visibility and parking assistance technology, options we always highlight when presenting lease quotes.',
    county: 'Camden County',
  },

  'long-island-ny': {
    intro:
      'Long Island drivers across Nassau and Suffolk Counties rely on personal vehicles for everything from LIE commutes to North Shore and Hamptons weekend trips. Capital Motor Cars delivers wholesale fleet lease specials straight to your Long Island driveway with zero dealership markups.',
    driveContext:
      'Commuting along the Long Island Expressway (I-495), Northern State Parkway, or Southern State Parkway makes AWD luxury crossovers, 3-row SUVs, and hybrid commuters top choices across Nassau and Suffolk.',
    nearbyCities: ['Garden City', 'Manhasset', 'Great Neck', 'Huntington', 'Smithtown', 'Melville'],
    marketNote:
      'New York State assesses 8.625% sales tax on the total lease payment stream in Nassau and Suffolk Counties; our brokers structure zero-down or capitalized tax options to keep upfront cash minimal.',
    county: 'Nassau & Suffolk Counties, NY',
  },

  'westchester-ny': {
    intro:
      'Westchester County executives and families in Scarsdale, White Plains, Rye, and Bedford demand luxury vehicles without spending hours at crowded Route 9 or Central Avenue dealerships. Capital Motor Cars handles everything remotely with 24-hour doorstep delivery.',
    driveContext:
      'Daily drives on I-95, the Hutchinson River Parkway, and the Taconic State Parkway favor refined AWD SUVs and executive sedans like the BMW X5, Mercedes GLE 350, and Audi Q7.',
    nearbyCities: ['White Plains', 'Scarsdale', 'Rye', 'New Rochelle', 'Yonkers', 'Armonk'],
    marketNote:
      'Westchester County lessees can take advantage of captive Multiple Security Deposits (MSDs) and loyalty rebates to cut money factors significantly on 36-month contracts.',
    county: 'Westchester County, NY',
  },

  'queens-ny': {
    intro:
      'Queens drivers from Astoria and Forest Hills to Bayside and Douglaston skip congested Northern Boulevard showrooms by leasing directly through Capital Motor Cars for transparent wholesale pricing and home delivery.',
    driveContext:
      'Navigating the Grand Central Parkway, LIE, and Cross Island Parkway requires responsive crossovers, compact luxury sedans, and fuel-efficient hybrids with modern driver assistance.',
    nearbyCities: ['Astoria', 'Forest Hills', 'Bayside', 'Flushing', 'Long Island City', 'Douglaston'],
    marketNote:
      'NYC residents face an 8.875% combined sales tax rate on lease payments; we itemize every DMV, registration, and tax line upfront with zero surprise finance-office add-ons.',
    county: 'Queens County, NY',
  },

  'bronx-ny': {
    intro:
      'Bronx residents in Riverdale, Pelham Bay, and Throgs Neck choose Capital Motor Cars for fast lease approvals, competitive $0 down terms, and complimentary vehicle delivery directly to your door.',
    driveContext:
      'Regular trips via the Major Deegan Expressway (I-87), Cross Bronx, and Henry Hudson Parkway make durable AWD SUVs and sedans with 360-degree cameras especially practical.',
    nearbyCities: ['Riverdale', 'Pelham Bay', 'Throgs Neck', 'Yonkers', 'Mount Vernon', 'Manhattan'],
    marketNote:
      'We handle NY DMV registration, plate transfers, and insurance binder verification remotely so you never wait in line at a Bronx dealership.',
    county: 'Bronx County, NY',
  },

  'staten-island-ny': {
    intro:
      'Staten Island is New York City’s most car-dependent borough, and drivers here know local dealership markups along Hylan Boulevard and Arthur Kill Road. Capital Motor Cars delivers wholesale NJ/NY fleet pricing straight across the Outerbridge and Goethals.',
    driveContext:
      'Daily commutes over the Verrazzano-Narrows Bridge and along the Staten Island Expressway (I-278) drive strong demand for 3-row family SUVs, pickup trucks, and AWD crossovers.',
    nearbyCities: ['Tottenville', 'Great Kills', 'New Dorp', 'St. George', 'Bayonne', 'Woodbridge'],
    marketNote:
      'Located just minutes away in Springfield Township, NJ, our concierge desk provides ultra-fast same-day or next-day delivery to every Staten Island neighborhood.',
    county: 'Richmond County, NY',
  },

  connecticut: {
    intro:
      'Connecticut drivers across Fairfield, New Haven, and Hartford Counties turn to Capital Motor Cars to access Tri-State fleet discounts and captive bank buy-rates rarely matched by local Connecticut showrooms.',
    driveContext:
      'Winter weather along I-95, the Merritt Parkway (Route 15), and I-84 makes all-wheel-drive luxury SUVs, hybrids, and electric vehicles top picks statewide.',
    nearbyCities: ['Greenwich', 'Stamford', 'Darien', 'Westport', 'Fairfield', 'New Haven'],
    marketNote:
      'Connecticut assesses its 6.35% (or 7.75% luxury) sales tax monthly on each lease payment rather than upfront, keeping your due-at-signing cash lower.',
    county: 'Connecticut',
  },

  'stamford-ct': {
    intro:
      'Stamford and Greenwich professionals rely on Capital Motor Cars for white-glove executive leasing, custom factory orders, and direct doorstep delivery to Harbor Point, Downtown Stamford, and North Stamford.',
    driveContext:
      'Commutes along I-95 and the Merritt Parkway favor performance sedans, plug-in hybrids, and flagship European SUVs with full factory warranty coverage.',
    nearbyCities: ['Greenwich', 'Darien', 'New Canaan', 'Norwalk', 'Westport', 'Rye'],
    marketNote:
      'We coordinate Connecticut DMV registration, out-of-state title paperwork, and trade-in equity payoffs seamlessly from our Tri-State concierge desk.',
    county: 'Fairfield County, CT',
  },

  pennsylvania: {
    intro:
      'Pennsylvania drivers across Greater Philadelphia, Bucks County, Montgomery County, and the Lehigh Valley use Capital Motor Cars to unlock wholesale Tri-State fleet pricing with direct home delivery.',
    driveContext:
      'Long highway stretches on the PA Turnpike (I-76/I-276), I-95, and Route 202 make comfortable SUVs, commercial pickup trucks, and 15k-mile lease tiers especially popular.',
    nearbyCities: ['Philadelphia', 'King of Prussia', 'Bryn Mawr', 'Doylestown', 'Allentown', 'Cherry Hill'],
    marketNote:
      'Pennsylvania taxes monthly lease payments (6% statewide plus 3% PA lease tax, or local Philadelphia/Allegheny adjustments), avoiding large upfront tax outlays at signing.',
    county: 'Pennsylvania',
  },

  'philadelphia-pa': {
    intro:
      'Philadelphia and Main Line drivers skip crowded Auto Mall negotiations by leasing through Capital Motor Cars, receiving itemized wholesale quotes and doorstep delivery across Center City, Chestnut Hill, and the Main Line.',
    driveContext:
      'Navigating I-76, I-95, and Main Line corridors makes compact luxury crossovers, EVs, and midsize sedans with parking assist top Philadelphia lease choices.',
    nearbyCities: ['Bryn Mawr', 'Ardmore', 'Wayne', 'Cherry Hill', 'Haddonfield', 'King of Prussia'],
    marketNote:
      'We handle PA PennDOT registration, plate transfers, and lease-return appraisals directly so you never have to drive out of state to pick up your vehicle.',
    county: 'Philadelphia & Main Line, PA',
  },
};

/** Get city data by slug (e.g. "jersey-city"), returns undefined if not found */
export function getCityData(citySlug: string): CityData | undefined {
  return CITY_DATA[citySlug.toLowerCase()];
}
