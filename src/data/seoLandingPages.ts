export interface LandingTableRow {
  label: string;
  value: string;
  notes: string;
}

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LocalAreaPage {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  eyebrow: string;
  heroHeading: string;
  directAnswer: string;
  siteContext: string[];
  typicalSpecs: LandingTableRow[];
  recommendedServices: Array<{ title: string; href: string; reason: string }>;
  faqs: LandingFaq[];
  featuredProject?: { title: string; href: string; image: string; caption: string };
}

export interface ServiceLandingPage {
  slug: string;
  name: string;
  title: string;
  description: string;
  eyebrow: string;
  heroHeading: string;
  directAnswer: string;
  highlights: Array<{ title: string; body: string }>;
  comparisonRows: LandingTableRow[];
  processSteps: Array<{ step: string; title: string; detail: string }>;
  faqs: LandingFaq[];
  featuredProject: { title: string; href: string; image: string; caption: string };
}

export const LOCAL_AREA_PAGES: LocalAreaPage[] = [
  {
    slug: 'financial-district-gachibowli',
    name: 'Financial District & Gachibowli',
    shortName: 'Financial District',
    title: 'Architects in Financial District & Gachibowli, Hyderabad | AGNAA',
    description:
      'AGNAA Design Studio is located in TNGOs Colony, Financial District, Gachibowli, Hyderabad 500032. Architecture, interiors, approvals, and complete design-and-build for homes, offices, and institutions.',
    eyebrow: 'Studio Headquarters · Hyderabad 500032',
    heroHeading: 'Architects in Financial District & Gachibowli.',
    directAnswer:
      'AGNAA Design Studio operates directly from 469 TNGOs Colony in Financial District, Gachibowli, Hyderabad 500032. Led by Ar. M. Sridhar Chauhan (SPA New Delhi, COA CA/2023/161405), the studio designs homes, executive interiors, institutional buildings, and commercial envelopes across west Hyderabad with fast on-site visits and stage-by-stage construction supervision.',
    siteContext: [
      'West Hyderabad sits on hard Deccan granitic strata — often within 1.5 to 3.0 metres of natural ground level — making accurate geotechnical checks and controlled excavation essential before finalizing basement or stilt parking plans.',
      'Heavy traffic noise near ISB Road, ORR service corridors, and Nanakramguda calls for insulated double-glazed windows, recessed west shading, and acoustic zoning for bedrooms and study spaces.',
      'Plots in TNGOs Colony, Gachibowli, and Nanakramguda range widely from 150–250 sq yd family plots to larger corner and commercial parcels governed by GHMC G.O. Ms. 168 and TG-bPASS.',
    ],
    typicalSpecs: [
      { label: 'Studio Distance', value: 'On-site in TNGOs Colony', notes: 'Easy walkthroughs and frequent site checks' },
      { label: 'Governing Rules', value: 'GHMC G.O. Ms. 168 & TG-bPASS', notes: 'Setbacks and height tied to plot size and road width' },
      { label: 'Indicative Build Budget', value: '₹1,850 – ₹3,200+ / sq ft', notes: 'Depends on structure, soil, basement, and finish level' },
      { label: 'Soil & Foundation', value: 'Deccan granite / morrum strata', notes: 'Verified via site soil test before footing design' },
      { label: 'Climate Priority', value: 'West sun shading + acoustic glazing', notes: 'Essential for summer comfort and traffic noise control' },
    ],
    recommendedServices: [
      { title: 'Custom Homes & Villas', href: '/services/home-and-villa-architects-hyderabad', reason: 'Compact urban plots, duplexes, and multi-generational residences.' },
      { title: 'Interiors & Custom Furniture', href: '/services/interiors-and-custom-furniture', reason: 'Executive suites, apartments, acoustic study rooms, and bespoke joinery.' },
      { title: 'GHMC & TG-bPASS Approvals', href: '/services/ghmc-tg-bpass-approvals', reason: 'Setback checks, parking plans, and sanction drawings.' },
    ],
    faqs: [
      {
        q: 'Where is the AGNAA Design Studio office in Gachibowli?',
        a: 'Our office is at 469 TNGOs Colony, Financial District, Gachibowli, Hyderabad 500032. Site visits across Gachibowli, Nanakramguda, and Financial District can usually be scheduled the same week.',
      },
      {
        q: 'Can you handle both architecture drawings and full site construction?',
        a: 'Yes. You can engage us for architectural design only, interiors only, or complete design-and-build with stage-by-stage payments and direct supplier material bills.',
      },
      {
        q: 'How much does it cost to build a house in Gachibowli in 2026?',
        a: 'Typical residential construction ranges from ₹1,850/sq ft (standard) to ₹2,450/sq ft (premium) and ₹3,200+/sq ft (signature finishes), excluding land, approvals, and site-specific excavation.',
      },
    ],
    featuredProject: {
      title: 'Institutional Campus Interiors',
      href: '/portfolio/2026/institutional-campus-interiors',
      image: '/projects/2026/p08-campus-office.webp',
      caption: 'Executive leadership suite & bespoke geometry · Hyderabad',
    },
  },
  {
    slug: 'kokapet-tellapur',
    name: 'Kokapet & Tellapur',
    shortName: 'Kokapet & Tellapur',
    title: 'Villa & Residential Architects in Kokapet & Tellapur | AGNAA',
    description:
      'Architects and design-and-build specialists for Kokapet, Neopolis, Narsingi, and Tellapur plots. G+2/G+3 villas, courtyard homes, HMDA/GHMC approvals, and transparent stage-by-stage execution.',
    eyebrow: 'West Hyderabad Growth Corridor',
    heroHeading: 'Villa & Home Architects in Kokapet & Tellapur.',
    directAnswer:
      'AGNAA designs and builds custom homes, courtyard villas, and mixed-use buildings across Kokapet, Narsingi, Gandipet, and Tellapur — minutes from our Financial District studio. Plans are tailored for HMDA/GHMC setbacks, solar shading against peak 42°C Deccan summers, groundwater hardness, and rainwater recharge compliance.',
    siteContext: [
      'Kokapet and Tellapur include both gated villa communities and independent 250–600 sq yd residential plots with generous daylight opportunity — ideal for double-height living spaces, shaded courtyards, and cross-ventilated bedrooms.',
      'Proximity to Osman Sagar / Himayat Sagar catchments means checking applicable lake buffer, FTL, and HMDA zoning guidelines early before buying or designing on borderline parcels.',
      'Hard borewell water in parts of Tellapur and Narsingi makes central water softening, accessible plumbing shafts, and durable exterior masonry detailing smart upfront investments.',
    ],
    typicalSpecs: [
      { label: 'Common Plot Sizes', value: '200 – 600 sq yds', notes: 'Stilt + 2 to Stilt + 3 family homes & courtyard villas' },
      { label: 'Jurisdiction', value: 'HMDA / GHMC / Municipal', notes: 'Verified per survey number and road width' },
      { label: 'Key Water Check', value: 'FTL / lake buffer & TDS check', notes: 'Confirm zoning & plumbing durability before execution' },
      { label: 'Passive Strategy', value: 'Deep chhajjas & courtyard stack effect', notes: 'Cuts afternoon AC load across west/south facades' },
      { label: 'Payment Structure', value: 'Stage-by-stage after inspection', notes: 'Original supplier invoices for major materials' },
    ],
    recommendedServices: [
      { title: 'Custom Homes & Villas', href: '/services/home-and-villa-architects-hyderabad', reason: 'Full planning from Vastu-aware floor plans to handover.' },
      { title: 'Cost Estimator', href: '/estimate', reason: 'Check realistic G+2 / G+3 villa budgets before starting.' },
      { title: 'GHMC & TG-bPASS Approvals', href: '/services/ghmc-tg-bpass-approvals', reason: 'Clean setbacks, stilt parking, and rainwater pit compliance.' },
    ],
    faqs: [
      {
        q: 'Do you design custom villas inside gated communities in Kokapet and Tellapur?',
        a: 'Yes — both independent plots and villa modification/interior commissions, working within community architectural guidelines and setback norms.',
      },
      {
        q: 'Can you integrate Vastu without compromising natural light and ventilation?',
        a: 'Yes. We align major rooms, kitchen, staircase, and entrance zones thoughtfully while protecting cross-ventilation, window ratios, and practical furniture clearances.',
      },
      {
        q: 'How early should we check HMDA zoning or lake buffer limits?',
        a: 'Ideally before finalizing land purchase or excavation. We verify applicable road-width limits, setbacks, and zoning during initial feasibility.',
      },
    ],
    featuredProject: {
      title: 'Courtyard Pool Estate',
      href: '/portfolio/2026/courtyard-pool-estate',
      image: '/projects/2026/p02-pool-estate-pool.webp',
      caption: '45×60 ft plot · 13,891 sq ft split-level residence with sunken court · Hyderabad',
    },
  },
  {
    slug: 'jubilee-hills-banjara-hills',
    name: 'Jubilee Hills & Banjara Hills',
    shortName: 'Jubilee Hills',
    title: 'Luxury Residence & Renovation Architects in Jubilee Hills & Banjara Hills | AGNAA',
    description:
      'Bespoke residences, structural renovations, clinics, and executive interiors across Jubilee Hills, Banjara Hills, and Film Nagar by Ar. M. Sridhar Chauhan (SPA New Delhi, COA CA/2023/161405).',
    eyebrow: 'Central Hyderabad Residences & Interiors',
    heroHeading: 'Architects in Jubilee Hills & Banjara Hills.',
    directAnswer:
      'For older bungalows, hillside plots, boutique clinics, and luxury apartments in Jubilee Hills and Banjara Hills, AGNAA combines SPA New Delhi architectural rigor with AKTC-honed craft in stone, timber, and natural light. We handle structural renewal, full residences, and bespoke interiors with complete client privacy.',
    siteContext: [
      'Many Jubilee Hills and Banjara Hills properties sit on sloped rocky terrain or involve upgrading 20–35 year-old RCC structures — requiring careful structural audits, waterproofing, and phased renovation planning.',
      'Tight neighborhood access demands disciplined site logistics, noise-controlled excavation (rock splitting instead of blasting), and minimal disruption to surrounding homes.',
      'Established tree cover and granite boulders are design assets worth keeping — framing courtyards and verandas around existing shade dramatically lowers glare and heat.',
    ],
    typicalSpecs: [
      { label: 'Core Work Types', value: 'Residences, Renovations & Interiors', notes: 'Plus boutique clinics and executive offices' },
      { label: 'Terrain Reality', value: 'Sloped granite outcrops', notes: 'Non-blasting splitting and stepped level planning' },
      { label: 'Client Privacy', value: 'Strict NDA & anonymous folio option', notes: 'Names and exact addresses withheld publicly' },
      { label: 'Material Craft', value: 'Natural stone, timber & lime finishes', notes: 'Informed by AKTC monument conservation detailing' },
      { label: 'Budget Range', value: '₹2,450 – ₹4,000+ / sq ft', notes: 'Tuned for custom joinery, lifts, and stone work' },
    ],
    recommendedServices: [
      { title: 'Custom Homes & Villas', href: '/services/home-and-villa-architects-hyderabad', reason: 'Quiet, timeless homes built around light and shade.' },
      { title: 'Interiors & Custom Furniture', href: '/services/interiors-and-custom-furniture', reason: 'Acoustic suites, staircases, kitchens, and solid wood joinery.' },
      { title: 'Hospital & Clinic Architecture', href: '/services/hospital-and-clinic-architecture', reason: 'Calm, daylight-rich specialty clinics and diagnostic centers.' },
    ],
    faqs: [
      {
        q: 'Can you renovate or add a floor to an older Jubilee Hills house?',
        a: 'Yes. We start with a measured survey and structural assessment to verify whether existing columns and footings safely support extensions before designing new levels or interiors.',
      },
      {
        q: 'Do you keep client identities and addresses private?',
        a: 'Yes. Exact site addresses, client names, and budgets are never published publicly without written permission.',
      },
    ],
    featuredProject: {
      title: 'Teak Staircase Atrium',
      href: '/design-studio/sculptural-stair-atrium',
      image: '/projects/manila/double-height-sculptural-atrium-lobby.webp',
      caption: 'Double-height timber joinery & sculpted daylight atrium',
    },
  },
  {
    slug: 'mokila-shankarpally',
    name: 'Mokila & Shankarpally',
    shortName: 'Mokila & Shankarpally',
    title: 'Farmhouse & Villa Architects in Mokila & Shankarpally | AGNAA',
    description:
      'Climate-smart villas, weekend farmhouses, and courtyard estates across Mokila, Shankarpally, and Chevella. Passive cooling, rainwater harvesting, and complete design-and-build execution.',
    eyebrow: 'West ORR Estates & Farmhouses',
    heroHeading: 'Villa & Farmhouse Architects in Mokila & Shankarpally.',
    directAnswer:
      'AGNAA designs breathable courtyard villas, weekend farmhouses, and low-rise estates across Mokila, Shankarpally, and Chevella. On larger peri-urban plots, we prioritize shaded verandahs, cross-ventilation, rainwater recharge, native planting, and realistic build budgets over glass boxes that trap heat.',
    siteContext: [
      'Larger plots along the Mokila–Shankarpally–Chevella belt allow low-slung spreads, breeze corridors, outdoor dining courts, and perimeter tree belts that reduce ambient summer temperatures noticeably.',
      'Semi-rural utility planning matters: sizing overhead/underground water storage, rainwater recharge pits, septic/STP systems, solar-ready roof layouts, and inverter rooms early avoids costly retrofits.',
      'Before designing on agricultural or peri-urban land, confirm land-use zoning, road access width, and applicable local panchayat or HMDA permissions.',
    ],
    typicalSpecs: [
      { label: 'Plot Typologies', value: '300 sq yds – 2+ acre farmsteads', notes: 'Weekend retreats, villas, and multigenerational homes' },
      { label: 'Climate Focus', value: 'Deep eaves, courts & passive cooling', notes: 'Built for open Deccan sun and monsoon drainage' },
      { label: 'Utilities Planning', value: 'Rainwater, STP, solar-ready roof', notes: 'Designed into the site plan from day one' },
      { label: 'Build Option', value: 'Drawings only or full build', notes: 'Stage-by-stage payments with documented site photos' },
      { label: 'Indicative Rate', value: '₹1,850 – ₹2,800+ / sq ft', notes: 'Civil shell plus tailored finishes and landscape' },
    ],
    recommendedServices: [
      { title: 'Custom Homes & Villas', href: '/services/home-and-villa-architects-hyderabad', reason: 'Indoor-outdoor courtyard homes grounded in local materials.' },
      { title: 'Setback & Envelope Calculator', href: '/calc/setback-envelope', reason: 'Quickly test buildable footprint before layout design.' },
      { title: 'Design & Build Process', href: '/constructions', reason: 'See how stage-by-stage payments and site supervision work.' },
    ],
    faqs: [
      {
        q: 'Do you design farmhouses and landscape layouts together?',
        a: 'Yes. Building placement, wind orientation, driveways, drainage slopes, trees, and water courts are planned as one unified site layout.',
      },
      {
        q: 'Can you supervise construction outside central Hyderabad?',
        a: 'Yes. We regularly supervise sites across west Hyderabad, Mokila, Shankarpally, and Vikarabad with structured milestone visits and photo logs.',
      },
    ],
    featuredProject: {
      title: 'Tropical Resort Villa & Pavilion',
      href: '/design-studio/balinese-resort-villa',
      image: '/projects/manila/balinese-luxury-resort-villa-exterior.webp',
      caption: 'Deep shaded eaves, timber warmth & indoor-outdoor courtyard living',
    },
  },
  {
    slug: 'vikarabad',
    name: 'Vikarabad District',
    shortName: 'Vikarabad',
    title: 'Architects in Vikarabad District, Telangana | Homes & Hospitals — AGNAA',
    description:
      'Active architectural and construction commissions in Vikarabad District, Telangana — including Hilltown Stilt+2 Residence and masonry-led climate-responsive homes built with local stone and RCC.',
    eyebrow: 'Active Telangana Sites',
    heroHeading: 'Architects in Vikarabad District, Telangana.',
    directAnswer:
      'AGNAA actively designs and supervises projects in Vikarabad District — including the under-construction Hilltown Stilt+2 Residence (cast RCC footings and column grid on a 37\'-6" × 49\'-6" plot). We tailor structural layouts, material sourcing, and thermal comfort to regional Telangana soils, masons, and climate.',
    siteContext: [
      'Working outside Hyderabad requires specifying locally durable, readily available materials — wirecut brick, sandstone, reliable Fe 500D steel, and clean concrete mixes — so local teams build accurately without fragile imports.',
      'Sloped plots and monsoon runoff around the Ananthagiri belt benefit from raised plinth levels, positive drainage away from foundations, and deep shaded overhangs over west and south windows.',
      'Clear working drawings, column-grid schedules, and milestone checks ensure construction quality matches Hyderabad studio standards even in district towns.',
    ],
    typicalSpecs: [
      { label: 'Active Site Proof', value: 'Hilltown Stilt+2 Residence', notes: 'Footings & column grid actively under construction' },
      { label: 'Plot Example', value: '37\'-6" × 49\'-6" (172.5 m²)', notes: 'Stilt + 2 + rooftop terrace deck' },
      { label: 'Material Strategy', value: 'Wirecut brick, sandstone & RCC', notes: 'Durable local palette with clear detailing' },
      { label: 'Site Supervision', value: 'Stage-gate drawings & photo audits', notes: 'Bar checks before pours, plumbing tests before tiling' },
      { label: 'Languages', value: 'English, Telugu & Hindi', notes: 'Smooth coordination with clients and site masons' },
    ],
    recommendedServices: [
      { title: 'Custom Homes & Villas', href: '/services/home-and-villa-architects-hyderabad', reason: 'Practical, cool, well-proportioned homes for Telangana towns.' },
      { title: 'Hospital & Clinic Architecture', href: '/services/hospital-and-clinic-architecture', reason: 'Breathable masonry healthcare facilities built for local climate.' },
      { title: 'RCC & Steel Calculator', href: '/calc/rcc', reason: 'Check preliminary concrete, cement, and rebar quantities.' },
    ],
    faqs: [
      {
        q: 'Do you take projects across Telangana towns outside Hyderabad?',
        a: 'Yes — we actively work in Vikarabad and across Telangana when clear drawing coordination and periodic site inspections can be scheduled.',
      },
      {
        q: 'How do you keep construction quality high in a district town?',
        a: 'By issuing clear dimensioned drawings, checking rebar before every slab or footing pour, keeping material specs simple and verifiable, and reviewing site photos at each stage.',
      },
    ],
    featuredProject: {
      title: 'Hilltown Stilt+2 Residence',
      href: '/portfolio/2026/hilltown-stilt-2-residence',
      image: '/projects/2026/p03-hilltown-site-wide.webp',
      caption: 'Cast RCC footings & column starter grid · Vikarabad District',
    },
  },
];

export const SERVICE_LANDING_PAGES: ServiceLandingPage[] = [
  {
    slug: 'home-and-villa-architects-hyderabad',
    name: 'Custom Homes & Villas',
    title: 'Home & Villa Architects in Hyderabad | Concept to Handover — AGNAA',
    description:
      'Custom house and villa architects in Hyderabad led by Ar. M. Sridhar Chauhan (SPA New Delhi, COA CA/2023/161405). Floor plans, 3D views, structural/MEP drawings, approvals, and stage-by-stage construction.',
    eyebrow: 'Residential Architecture · Hyderabad',
    heroHeading: 'Homes & villas drawn for light, air, and daily life.',
    directAnswer:
      'AGNAA designs custom family homes, duplexes, courtyard villas, and full renovations across Hyderabad and Telangana. Every plan balances plot setbacks, natural cross-ventilation, west-sun shading, practical furniture layouts, optional Vastu alignment, and a realistic budget — delivered as drawings alone or complete design-and-build with stage-by-stage payments.',
    highlights: [
      { title: 'Real livable proportions', body: 'Comfortable stairs, kitchen work triangles, dry/wet bath zoning, generous storage, and daylight on two sides wherever the plot allows.' },
      { title: 'Built for Hyderabad heat', body: 'Deep shaded balconies, terracotta/jali screens, light roof treatments, and recessed west openings cut afternoon heat gain naturally.' },
      { title: 'Clear cost before digging', body: 'Preliminary budget estimates and line-item specifications are agreed before excavation so you avoid mid-build surprises.' },
      { title: 'One coordinated drawing set', body: 'Architectural, structural, electrical, plumbing, and door/window drawings aligned together before contractors break ground.' },
    ],
    comparisonRows: [
      { label: 'Plot Types', value: '150 sq yd urban plots to 1+ acre estates', notes: 'New builds, G+1 to G+4, and renovations' },
      { label: 'Indicative Build Rate', value: '₹1,850 – ₹3,200+ / sq ft', notes: 'Standard, Premium, or Signature finish levels' },
      { label: 'Engagement Options', value: 'Design-only OR Design & Build', notes: 'Flexible based on your preferred contractor setup' },
      { label: 'Payment Approach', value: 'Stage-by-stage after inspection', notes: 'Original supplier bills shared for major materials' },
      { label: 'Statutory Alignment', value: 'GHMC G.O. Ms. 168, TG-bPASS, NBC 2026', notes: 'Setbacks, stilt height, and rainwater pits verified' },
    ],
    processSteps: [
      { step: '01', title: 'Site Walk & Brief', detail: 'Plot visit, road width check, family room list, sun/wind study, and budget range.' },
      { step: '02', title: 'Concept Plans & Massing', detail: 'Floor plans, furniture fit, Vastu balance, and 3D daylight views refined together.' },
      { step: '03', title: 'Working Drawings & Approvals', detail: 'Municipal submission set plus full structural, plumbing, and electrical coordination.' },
      { step: '04', title: 'Site Execution & Handover', detail: 'Stage-by-stage site checks, photo logs, material bill tracking, and snag closure.' },
    ],
    faqs: [
      {
        q: 'How much does an architect charge for a house in Hyderabad?',
        a: 'Architectural fees depend on plot area, scope (design-only vs full supervision vs interiors), and complexity. Share your plot size on /start-project for a clear written proposal.',
      },
      {
        q: 'Can you design a home on a compact 150–200 sq yd plot?',
        a: 'Yes. Smart layouts on compact plots make the biggest difference — good natural light, zero wasted corridors, clean parking, and efficient vertical stairs.',
      },
      {
        q: 'Do I have to use your construction team?',
        a: 'No. You can hire AGNAA strictly for architectural and interior design, or engage us for full design-and-build management.',
      },
    ],
    featuredProject: {
      title: 'Courtyard Pool Estate',
      href: '/portfolio/2026/courtyard-pool-estate',
      image: '/projects/2026/p02-pool-estate-pool.webp',
      caption: '13,891 sq ft split-level residence with sunken court · Hyderabad',
    },
  },
  {
    slug: 'hospital-and-clinic-architecture',
    name: 'Hospital & Clinic Architecture',
    title: 'Hospital & Clinic Architects in Hyderabad & Telangana | AGNAA',
    description:
      'Healthcare architecture in Telangana led by Ar. M. Sridhar Chauhan (SPA New Delhi, COA CA/2023/161405). Calm patient circulation, ambulance bays, terracotta jali climate envelopes, and NBC 2026 fire safety.',
    eyebrow: 'Healthcare Architecture · Telangana',
    heroHeading: 'Calm, breathable hospitals & clinics built for people.',
    directAnswer:
      'AGNAA designs hospitals, nursing homes, and specialty clinics across Telangana — led by our active Gayatri Hospital commission featuring brick masonry arches, a bespoke terracotta Caduceus jali screen, planted terraces, and intuitive ambulance and patient arrival. Layouts comply strictly with NBC 2026 healthcare corridor widths, ramp slopes, and fire-safety egress.',
    highlights: [
      { title: 'Clear patient & staff flow', body: 'Separate emergency/ambulance drop-off, outpatient waiting, diagnostic zones, inpatient rooms, and clean/soiled service paths.' },
      { title: 'Non-clinical warmth', body: 'Terracotta screens, daylight courts, and planted terraces lower glare and anxiety compared to sealed glass boxes.' },
      { title: 'Fire, ramp & lift compliance', body: 'Bed-sized lifts, proper 2.0 m+ hospital exit clearances, turning radii, and stair geometry checked against NBC 2026.' },
      { title: 'Practical MEP integration', body: 'Medical gas routes, UPS/DG backup rooms, wet risers, STP, and maintenance access built neatly into floor plates.' },
    ],
    comparisonRows: [
      { label: 'Active Flagship', value: 'Gayatri Hospital, Telangana', notes: 'G+2 + Penthouse · Masonry & terracotta jali · Under construction' },
      { label: 'Facility Types', value: 'Clinics, Diagnostics & Multi-Specialty', notes: 'New builds and phased floor renovations' },
      { label: 'Key Safety Standards', value: 'NBC 2026 Part F & Fire NOC checks', notes: 'Stair widths, travel distance, ambulance turning' },
      { label: 'Climate Strategy', value: 'Terracotta jali & shaded terraces', notes: 'Cuts west heat gain while filtering daylight' },
      { label: 'Site Delivery', value: 'Stage-by-stage drawings & supervision', notes: 'Coordinated with structural, MEP & biomedical teams' },
    ],
    processSteps: [
      { step: '01', title: 'Department & Bed Planning', detail: 'OPD, diagnostics, OT/ICU, pharmacy, parking, and ambulance circulation mapped cleanly.' },
      { step: '02', title: 'NBC & Fire Feasibility', detail: 'Exit stairs, bed-lift sizing, driveway turning radius, and setback envelopes locked early.' },
      { step: '03', title: 'Facade & MEP Coordination', detail: 'Breathable sun-shading envelope coordinated with HVAC, medical gases, and electrical risers.' },
      { step: '04', title: 'Site Supervision', detail: 'Regular site audits for masonry arches, structural slabs, waterproofing, and patient comfort.' },
    ],
    faqs: [
      {
        q: 'Can you design small clinics or diagnostic centres as well as full hospitals?',
        a: 'Yes — from compact specialty clinics and interiors to G+2/G+4 multi-specialty hospitals with ambulance bays and inpatient wards.',
      },
      {
        q: 'What are the key fire and width rules for hospitals under NBC 2026?',
        a: 'Hospitals require wider corridors and exit doors (2.0 m clear minimum for main exit doors), compliant bed lifts, protected staircases, and clear fire-tender access around the building.',
      },
    ],
    featuredProject: {
      title: 'Gayatri Hospital',
      href: '/portfolio/2026/terracotta-healthcare-facility',
      image: '/projects/2026/p01-healthcare-hero.webp',
      caption: 'Terracotta Caduceus jali screen, brick arches & shaded arrival · Telangana',
    },
  },
  {
    slug: 'interiors-and-custom-furniture',
    name: 'Interiors & Custom Furniture',
    title: 'Home, Office & Executive Interior Designers in Hyderabad | AGNAA',
    description:
      'Architectural interiors, acoustic suites, modular kitchens, staircases, and custom timber/steel furniture in Hyderabad by AGNAA Design Studio. Zero clutter, honest materials, clear itemized costing.',
    eyebrow: 'Interiors & Bespoke Joinery · Hyderabad',
    heroHeading: 'Calm interiors shaped by proportion, light, and joinery.',
    directAnswer:
      'AGNAA approaches interiors as architecture — starting with daylight, acoustic comfort, lighting warmth, storage geometry, and honest materials like solid timber, stone, matte lacquer, and steel. We design and execute executive offices, conference suites, apartments, full villas, and custom furniture across Hyderabad with itemized material transparency.',
    highlights: [
      { title: 'One unified geometry', body: 'Ceilings, lighting coves, wall paneling, doors, and custom desks align to a single spatial datum rather than scattered decoration.' },
      { title: 'Bespoke furniture & joinery', body: 'Custom dining tables, sculpted staircases, executive desks, wardrobes, and acoustic shelving built to exact millimetre drawings.' },
      { title: 'Lighting & acoustics first', body: 'Layered 2700–3000K warm lighting, glare-free workspaces, and acoustic treatment for conference rooms and home theatres.' },
      { title: 'Clear itemized budgets', body: 'Material grades (plywood, veneer, stone, hardware, glass) are priced openly before carpentry starts.' },
    ],
    comparisonRows: [
      { label: 'Scope', value: 'Villas, Apartments & Executive Offices', notes: 'Full turnkey interiors or design-only packages' },
      { label: 'Flagship Example', value: 'Institutional Campus Interiors', notes: 'Leadership suite, conference room & custom steel/glass desk' },
      { label: 'Core Materials', value: 'Walnut, Burma teak, stone, matte finishes', notes: 'Durable hardware and repairable real materials' },
      { label: 'Planning Tool', value: 'Interior Cost Estimator', notes: 'Free budgeting guide at agnaa.in/calc/interior-cost' },
    ],
    processSteps: [
      { step: '01', title: 'Measured Survey', detail: 'Exact wall, beam, window, AC, and electrical point measurements on site.' },
      { step: '02', title: 'Layout & Mood Palette', detail: 'Furniture plans, storage capacity, natural lighting, and material sample board.' },
      { step: '03', title: 'Joinery & MEP Drawings', detail: 'False ceiling, lighting loops, carpentry shop drawings, and exact hardware list.' },
      { step: '04', title: 'Execution & Styling', detail: 'Site checks, polish/paint finishes, deep cleaning, and snag handover.' },
    ],
    faqs: [
      {
        q: 'Can we estimate our interior budget before meeting?',
        a: 'Yes — try our free Interior Cost Estimator at agnaa.in/calc/interior-cost, or share your floor plan on /start-project for a tailored scope note.',
      },
      {
        q: 'Do you design single rooms like an office suite or staircase atrium?',
        a: 'Yes — we take select focused commissions such as leadership suites, conference rooms, kitchens, and signature staircases.',
      },
    ],
    featuredProject: {
      title: 'Institutional Campus Interiors',
      href: '/portfolio/2026/institutional-campus-interiors',
      image: '/projects/2026/p08-campus-office.webp',
      caption: 'Hexagonal cove ceiling, walnut paneling & bespoke steel-and-glass desk · Hyderabad',
    },
  },
  {
    slug: 'ghmc-tg-bpass-approvals',
    name: 'GHMC & TG-bPASS Approvals',
    title: 'GHMC, HMDA & TG-bPASS Building Approval Architect Hyderabad | AGNAA',
    description:
      'Plot feasibility checks, GHMC G.O. Ms. 168 setback calculations, FSI/height review, parking plans, and TG-bPASS submission drawings prepared by COA-registered architect Ar. M. Sridhar Chauhan.',
    eyebrow: 'Statutory Planning · Hyderabad & Telangana',
    heroHeading: 'Clear plot feasibility & approval drawings before you build.',
    directAnswer:
      'Before spending on excavation, AGNAA checks your plot against GHMC G.O. Ms. 168, HMDA zoning, and TG-bPASS rules — calculating permissible setbacks, road-width height limits, stilt parking clearances, and rainwater recharge pits. Drawings are prepared and guided by COA-registered architect Ar. M. Sridhar Chauhan (Reg. CA/2023/161405).',
    highlights: [
      { title: 'Check setbacks before design', body: 'Avoid rejected submissions or costly encroachment notices by locking mandatory front, side, and rear open spaces early.' },
      { title: 'Stilt parking & mortgage clarity', body: 'Plan compliant headroom, column grids, turning radii, and document requirements smoothly for TG-bPASS scrutiny.' },
      { title: 'NBC 2026 safety built in', body: 'Ventilation shafts, window ratios, staircase tread/riser comfort, and fire egress designed right into the first concept plan.' },
      { title: 'Free self-check calculators', body: 'Test rough setbacks, FSI, and plot conversions anytime using our free Hyderabad calculators before booking a review.' },
    ],
    comparisonRows: [
      { label: 'Applicable Frameworks', value: 'GHMC G.O. Ms. 168 · HMDA · TG-bPASS', notes: 'Plus NBC 2026 safety and ventilation norms' },
      { label: 'Signing Architect', value: 'COA Reg. CA/2023/161405', notes: 'Ar. M. Sridhar Chauhan, SPA New Delhi' },
      { label: 'Typical Checks', value: 'Setbacks, Height, Parking, Rainwater', notes: 'Plus FTL/lake buffer and road-widening check' },
      { label: 'Free Tools', value: 'Setback & FSI Calculators', notes: 'Available at /calc/setback-envelope and /calc/fsi' },
    ],
    processSteps: [
      { step: '01', title: 'Document & Survey Review', detail: 'Link documents, plot dimensions, facing, and abutting road width checked.' },
      { step: '02', title: 'Buildable Envelope Study', detail: 'Clear maximum footprint, floor count, stilt parking, and setback diagram.' },
      { step: '03', title: 'Submission Drawing Set', detail: 'Compliant floor plans, sections, elevations, rainwater pit, and area statements.' },
      { step: '04', title: 'Scrutiny Follow-through', detail: 'Revisions coordinated promptly until approval clearance is ready for site start.' },
    ],
    faqs: [
      {
        q: 'Can I check if G+2 or G+3 is allowed on my Hyderabad plot?',
        a: 'Permissible height depends on both plot size and abutting road width under G.O. Ms. 168. Use our free FSI and Setback calculators first, then share your plot dimensions on /start-project for a verified check.',
      },
      {
        q: 'Why do building plans get delayed or rejected during scrutiny?',
        a: 'The most common reasons are wrong setback dimensions, stair riser/tread violations, insufficient parking clearance, missing rainwater harvesting pits, or mismatches between survey boundaries and submitted drawings.',
      },
    ],
    featuredProject: {
      title: 'Mixed-Use Jali Study',
      href: '/portfolio/2026/mixed-use-jali-study',
      image: '/projects/2026/p06-mixed-use-hero.webp',
      caption: 'G+4 mixed-use envelope study balancing commercial frontage & upper suites · Hyderabad',
    },
  },
];

export function getAreaPage(slug: string): LocalAreaPage | undefined {
  return LOCAL_AREA_PAGES.find((p) => p.slug === slug);
}

export function getServicePage(slug: string): ServiceLandingPage | undefined {
  return SERVICE_LANDING_PAGES.find((p) => p.slug === slug);
}
