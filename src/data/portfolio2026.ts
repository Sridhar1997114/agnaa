// ─────────────────────────────────────────────────────────────
// AGNAA DESIGN STUDIO — 2026 SELECTED WORKS (STANDALONE EDITION)
// Kept cleanly separate from the 2020–2024 Studio Archive (studioProjects.ts).
// Privacy-safe public folio: client names, organization names, exact street
// addresses, and commercial terms are withheld throughout.
// ─────────────────────────────────────────────────────────────

export interface Portfolio2026Fact {
  label: string;
  value: string;
}

export interface Portfolio2026Plate {
  src: string;
  caption: string;
  aspect: 'square' | 'landscape' | 'portrait';
}

export interface Portfolio2026Project {
  slug: string;
  order: number;
  title: string;
  typology: string;
  location: string;
  status: string;
  scope: string;
  coverImage: string;
  coverAspect: 'square' | 'landscape';
  facts: Portfolio2026Fact[];
  highlights: string[];
  plates: Portfolio2026Plate[];
}

export interface Portfolio2026ArchiveRow {
  num: string;
  title: string;
  scope: string;
  location: string;
  status: string;
}

export interface Portfolio2026Venture {
  id: 'ava' | 'sparc' | 'fine8' | 'offline-ai';
  name: string;
  line: string;
  tag: string;
}

export const PORTFOLIO_2026_PDF_URL = '/downloads/AGNAA_2026_Selected_Works_Portfolio.pdf';
export const PORTFOLIO_2026_PDF_SIZE = '13.3 MB';
export const PORTFOLIO_2026_PAGES = 18;

export const PORTFOLIO_2026_PROJECTS: Portfolio2026Project[] = [
  {
    slug: 'terracotta-healthcare-facility',
    order: 1,
    title: 'Terracotta Healthcare Facility',
    typology: 'Healthcare Architecture',
    location: 'Telangana',
    status: 'Under Construction',
    scope:
      'A calm, breathable alternative to clinical glass boxes. Terracotta jali screens featuring a bespoke Caduceus pattern, planted terraces, and warm masonry arches shade the west sun and make arrival intuitive for patients and families.',
    coverImage: '/projects/2026/p01-healthcare-hero.webp',
    coverAspect: 'square',
    facts: [
      { label: 'Typology', value: 'G+2 + Penthouse' },
      { label: 'Arrival', value: 'Ambulance Bay & Ramp' },
      { label: 'Envelope', value: 'Brick & Terracotta Jali' },
      { label: 'Site Stage', value: 'Masonry & Roofing' },
    ],
    highlights: [
      'Caduceus terracotta jali facade screen',
      'Twin brick ground-floor arches & circular openings',
      'Staggered planted steps with barrier-free stretcher ramp',
      'Live masonry & roof hoist progress documented 29 Jul 2026',
    ],
    plates: [
      {
        src: '/projects/2026/p01-healthcare-hero.webp',
        caption: 'Exterior perspective — Caduceus terracotta jali screen and ambulance arrival bay.',
        aspect: 'square',
      },
      {
        src: '/projects/2026/p01-healthcare-site.webp',
        caption: 'On site (29 Jul 2026) — masonry arches, circular openings, and roof hoist.',
        aspect: 'portrait',
      },
      {
        src: '/projects/2026/p01-healthcare-court.webp',
        caption: 'Dec 2026 study — elevated drop-off court, ambulance bay, and wheelchair ramp.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p01-healthcare-entry.webp',
        caption: 'Threshold study — twin brick arches and terracotta jali screen.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p01-healthcare-steps.webp',
        caption: 'Dec 2026 update — staggered planted steps and barrier-free stretcher ramp.',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'courtyard-pool-estate',
    order: 2,
    title: 'Courtyard Pool Estate',
    typology: 'New Residence & Renovation',
    location: 'Hyderabad',
    status: 'Ongoing',
    scope:
      'An existing G+2 home is structurally renewed and joined with a split-level mezzanine wing. Perforated stone screens filter western light across a sunken plunge pool, basalt waterfall, and double-height family living volumes.',
    coverImage: '/projects/2026/p02-pool-estate-majlis.webp',
    coverAspect: 'landscape',
    facts: [
      { label: 'Plot', value: '45 × 60 ft' },
      { label: 'Built Area', value: '13,891 sq ft' },
      { label: 'Configuration', value: 'G+3 + 3 Mezzanines' },
      { label: 'Water Court', value: 'Plunge Pool & Waterfall' },
    ],
    highlights: [
      'Charbagh majlis lounge & feature water wall',
      'Existing G+2 renovation integrated with new 3rd floor & mezzanines',
      '2,700 sq ft terrace garden & 6-passenger lift core',
      'Isometric floor cutaways for wellness ground level & open living above',
    ],
    plates: [
      {
        src: '/projects/2026/p02-pool-estate-majlis.webp',
        caption: 'Charbagh majlis lounge and feature water wall.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p02-pool-estate-pool.webp',
        caption: 'Sunken plunge pool court, basalt waterfall, and cantilevered mezzanine.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p02-pool-estate-gf-iso.webp',
        caption: 'Ground floor isometric cutaway — pool court, gym, parking, and service entry.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p02-pool-estate-ff-iso.webp',
        caption: 'First floor isometric cutaway — grand living, dining, and kitchen suite.',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'hilltown-stilt-2-residence',
    order: 3,
    title: 'Hilltown Stilt+2 Residence',
    typology: 'G+2 New Construction',
    location: 'Vikarabad District, Telangana',
    status: 'Under Construction',
    scope:
      'Stilt + 2 family residence with rooftop terrace deck, balancing sandstone and wirecut brick material studies against a panoramic curved glass option. Excavation is complete, isolated footings are cast, and column shuttering is underway.',
    coverImage: '/projects/2026/p03-hilltown-twilight.webp',
    coverAspect: 'landscape',
    facts: [
      { label: 'Plot Size', value: '37\'-6" × 49\'-6" (172.5 m²)' },
      { label: 'Massing', value: 'Stilt + 2 + Terrace Deck' },
      { label: 'Current Stage', value: 'Footings & Columns' },
      { label: 'Site Photos', value: '22 Dec 2026' },
    ],
    highlights: [
      'Material studies: sandstone/brick twilight & panoramic curved glass',
      'Issued architectural, structural & 32-zone Vastu drawing set',
      'Isolated RCC footings cast & column starter shuttering on site (22 Dec 2026)',
    ],
    plates: [
      {
        src: '/projects/2026/p03-hilltown-twilight.webp',
        caption: 'Material study A — sandstone and brick twilight elevation.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p03-hilltown-glass.webp',
        caption: 'Material study B — panoramic curved glass facade option.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p03-hilltown-site-wide.webp',
        caption: 'Site overview (22 Dec 2026) — cast RCC footings and grid alignment.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p03-hilltown-site-cols.webp',
        caption: 'Detail (22 Dec 2026) — column shuttering and rebar cages.',
        aspect: 'portrait',
      },
    ],
  },
  {
    slug: 'village-courtyard-suite',
    order: 4,
    title: 'Village Courtyard Suite',
    typology: 'Residential Renovation',
    location: 'Telangana',
    status: 'Under Construction',
    scope:
      'Targeted vertical and interior renovation of a narrow 13\'-8" clear-width suite — reorganizing bedroom, bath, foyer, and hall around 32-zone Vastu alignment, topped with a lightweight pitched MS steel roof truss extension.',
    coverImage: '/projects/2026/p04-courtyard-suite-iso.webp',
    coverAspect: 'square',
    facts: [
      { label: 'Suite Width', value: '13\'-8" Clear' },
      { label: 'Program', value: 'Bedroom · Bath & Foyer · Hall' },
      { label: 'Alignment', value: '32-Zone Vastu Checked' },
      { label: 'Site Photos', value: '06–08 Dec 2026' },
    ],
    highlights: [
      '3D cutaway visualizing living suite & planted terrace',
      'Dimensioned floor plan option with compact spatial zoning',
      'Live masonry infill & pitched steel truss framing (06–08 Dec 2026)',
    ],
    plates: [
      {
        src: '/projects/2026/p04-courtyard-suite-iso.webp',
        caption: '3D cutaway — living suite and planted terrace.',
        aspect: 'square',
      },
      {
        src: '/projects/2026/p04-courtyard-suite-plan.webp',
        caption: 'Option 02 — dimensioned floor plan layout.',
        aspect: 'portrait',
      },
      {
        src: '/projects/2026/p04-courtyard-suite-truss.webp',
        caption: 'On site (06 Dec 2026) — pitched steel roof truss framing.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p04-courtyard-suite-ext.webp',
        caption: 'On site (08 Dec 2026) — upper extension plaster and frame.',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'multi-level-family-residence',
    order: 5,
    title: 'Multi-Level Family Residence',
    typology: 'G+3 Facade & Structure',
    location: 'Telangana',
    status: 'Design Development',
    scope:
      'Stilt + 3 family building with corner shrine and structural package, explored through two contrasting facade studies: a wrap frame with louvered core and a curved arched colonnade.',
    coverImage: '/projects/2026/p05-family-res-v1.webp',
    coverAspect: 'landscape',
    facts: [
      { label: 'Massing', value: 'Stilt + 3' },
      { label: 'Scope', value: 'Facade & Structural Package' },
      { label: 'Status', value: 'Design Development' },
      { label: 'Year', value: '2026' },
    ],
    highlights: [
      'Facade Option A — wrap frame and louvered vertical core',
      'Facade Option B — curved arched colonnade expression',
      'Corner shrine integration & structural coordination',
    ],
    plates: [
      {
        src: '/projects/2026/p05-family-res-v1.webp',
        caption: 'Facade Option A — wrap frame and louvered core.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p05-family-res-v2.webp',
        caption: 'Facade Option B — curved arched colonnade.',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'mixed-use-jali-study',
    order: 6,
    title: 'Mixed-Use Jali Study',
    typology: 'Mixed-Use Study',
    location: 'Hyderabad',
    status: 'Concept & Feasibility',
    scope:
      'G+4 mixed-use envelope pairing south commercial frontage with north residential and suite floors, screened with terracotta jali and slatted solar shading.',
    coverImage: '/projects/2026/p06-mixed-use-hero.webp',
    coverAspect: 'landscape',
    facts: [
      { label: 'Envelope', value: 'G+4 Mixed-Use' },
      { label: 'Frontage', value: 'South Commercial' },
      { label: 'Upper Floors', value: 'North Residential / Suites' },
      { label: 'Status', value: 'Concept & Feasibility' },
    ],
    highlights: [
      'Terracotta jali and slatted shading facade study',
      'Street-facing commercial frontage with upper suite privacy',
      'Volumetric G+4 massing envelope model',
    ],
    plates: [
      {
        src: '/projects/2026/p06-mixed-use-hero.webp',
        caption: 'Primary perspective — mixed-use facade study (2026 portfolio cover).',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p06-mixed-use-jali.webp',
        caption: 'Street perspective — terracotta jali and slatted shading.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p06-mixed-use-model.webp',
        caption: 'Studio massing study — G+4 envelope.',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'courtyard-residence',
    order: 7,
    title: 'Courtyard Residence',
    typology: 'Elevation & Execution',
    location: 'Telangana',
    status: 'Under Construction',
    scope:
      'Evening elevation visualization paired with live on-site execution — RCC roof slab cast, cantilevered external staircase poured, and ground-floor brick masonry progressing.',
    coverImage: '/projects/2026/p07-courtyard-res-night.webp',
    coverAspect: 'landscape',
    facts: [
      { label: 'Location', value: 'Telangana' },
      { label: 'Scope', value: 'Elevation & Execution' },
      { label: 'Site Stage', value: 'RCC Slab, Stair & Masonry' },
      { label: 'Year', value: '2026' },
    ],
    highlights: [
      'Evening elevation & architectural lighting study',
      'Live site: RCC roof slab & cantilevered external stair cast',
      'Infill brick masonry actively underway',
    ],
    plates: [
      {
        src: '/projects/2026/p07-courtyard-res-night.webp',
        caption: 'Design study — evening elevation and lighting.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p07-courtyard-res-site.webp',
        caption: 'On site — RCC slab, cantilevered stair, and brick masonry.',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'institutional-campus-interiors',
    order: 8,
    title: 'Institutional Campus Interiors',
    typology: 'Campus Interiors',
    location: 'Hyderabad',
    status: 'Interiors · 2026',
    scope:
      'Institutional leadership suite, conference room, and custom furniture unified by a single hexagonal geometry carried across tiered cove ceilings, acoustic walls, and a bespoke steel-and-frosted-glass executive desk.',
    coverImage: '/projects/2026/p08-campus-office.webp',
    coverAspect: 'landscape',
    facts: [
      { label: 'Scope', value: 'Interiors & Bespoke Joinery' },
      { label: 'Location', value: 'Hyderabad' },
      { label: 'Palette', value: 'Walnut · Matte White · Warm LED' },
      { label: 'Year', value: '2026' },
    ],
    highlights: [
      'Unified hexagonal motif across ceiling, display wall & desk',
      'Tiered illuminated hexagonal false ceiling executive cabin',
      'Conference room with acoustic ceiling & collaboration suite',
      'Bespoke hexagonal steel & frosted glass executive desk',
    ],
    plates: [
      {
        src: '/projects/2026/p08-campus-office.webp',
        caption: 'Executive suite interior and campus spatial study.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p08-campus-ceiling.webp',
        caption: 'Executive cabin — tiered hexagonal ceiling and backlit display wall.',
        aspect: 'square',
      },
      {
        src: '/projects/2026/p08-campus-conf.webp',
        caption: 'Conference room — acoustic ceiling and collaboration suite.',
        aspect: 'landscape',
      },
      {
        src: '/projects/2026/p08-campus-desk.webp',
        caption: 'Bespoke furniture — hexagonal steel and frosted glass executive desk.',
        aspect: 'landscape',
      },
    ],
  },
];

export const PORTFOLIO_2026_ARCHIVE: Portfolio2026ArchiveRow[] = [
  {
    num: '09',
    title: 'Kakinada West Bungalow',
    scope: '50 × 50 ft Residence · Client Docket & Plans',
    location: 'Andhra Pradesh',
    status: '2026',
  },
  {
    num: '10',
    title: 'Spatial Vastu Audit',
    scope: '32-Zone Digital Audit & Non-Demolition Remedies',
    location: 'Australian Client',
    status: '2026',
  },
  {
    num: '11',
    title: 'Life Sciences Brand & Web',
    scope: 'Brand Identity, Pitch Deck & Web Application',
    location: 'Hyderabad',
    status: '2026',
  },
  {
    num: '12',
    title: 'Pharma Brand Strategy',
    scope: 'Brand Strategy & Visual Identity · Upcoming',
    location: 'Hyderabad',
    status: 'Booked',
  },
];

export const PORTFOLIO_2026_VENTURES: Portfolio2026Venture[] = [
  {
    id: 'ava',
    name: 'AVA — Voice Agent',
    line: 'Complete offline Windows voice-typing software created by AGNAA Design Studio for AGNAA Foundation.',
    tag: 'Desktop Software',
  },
  {
    id: 'sparc',
    name: 'SPARC',
    line: 'Professional knowledge network for creative practitioners, starting with the SPA alumni community.',
    tag: 'Web Platform',
  },
  {
    id: 'fine8',
    name: 'Fine8',
    line: 'Calm, private life-design app turning daily habits, focus, and reflection into a visible rhythm.',
    tag: 'Mobile & Web App',
  },
  {
    id: 'offline-ai',
    name: 'Offline AI Models',
    line: 'Developing private, offline artificial intelligence models for local speech, drafting, and reasoning.',
    tag: 'Local AI R&D',
  },
];
