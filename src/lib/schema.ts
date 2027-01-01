export const AGNAA_SITE_URL = 'https://agnaa.in';
export const AGNAA_PHONE_DISPLAY = '+91 88262 14348';
export const AGNAA_PHONE_E164 = '+91-8826214348';
export const AGNAA_PHONE_TEL = 'tel:+918826214348';
export const AGNAA_EMAIL = 'sridhar.ar@agnaa.in';
export const AGNAA_WHATSAPP_URL =
  'https://wa.me/918826214348?text=Hi%20Ar.%20Sridhar%2C%20I%20found%20agnaa.in%20and%20would%20like%20to%20discuss%20a%20project.';

export const AGNAA_SAME_AS = [
  'https://www.linkedin.com/company/agnaa-design',
  'https://www.instagram.com/agnaa_design',
  'https://www.youtube.com/@agnaadesignstudio',
  'https://x.com/agnaastudio',
  'https://www.facebook.com/agnaadesignstudio',
  'https://github.com/Sridhar1997114',
];

export const AGNAA_ENTITY_DESCRIPTION =
  'AGNAA is a Hyderabad architecture, interiors, urban design, and construction studio founded by Council of Architecture registered architect Ar. M. Sridhar Chauhan (SPA New Delhi, Reg. CA/2023/161405). With 114+ commissions across India and conservation experience alongside the Aga Khan Trust for Culture (Sunder Nursery and Humayun\'s Tomb), the studio offers an interactive 3D GHMC plot & cost configurator and takes homes, hospitals, apartments, and campuses from concept to handover with transparent construction tiers (Economic ₹1,700/sft, Standard ₹2,150/sft, Premium ₹2,400/sft), stage-by-stage payments, and direct material billing. AGNAA also builds free offline software including AVA — AGNAA Voice Agent v2.0 for Windows.';

export function buildGlobalSchemaGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${AGNAA_SITE_URL}/#website`,
        url: AGNAA_SITE_URL,
        name: 'AGNAA',
        alternateName: ['AGNAA Design Studio', 'agnaa.in'],
        inLanguage: 'en-IN',
        publisher: { '@id': `${AGNAA_SITE_URL}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${AGNAA_SITE_URL}/#organization`,
        name: 'AGNAA Design Studio',
        alternateName: ['AGNAA', 'AGNAA™', 'AGNAA Foundation'],
        url: AGNAA_SITE_URL,
        logo: `${AGNAA_SITE_URL}/apple-touch-icon.png`,
        image: `${AGNAA_SITE_URL}/og-image.png`,
        description: AGNAA_ENTITY_DESCRIPTION,
        email: AGNAA_EMAIL,
        telephone: AGNAA_PHONE_E164,
        identifier: {
          '@type': 'PropertyValue',
          name: 'Council of Architecture Registration',
          value: 'CA/2023/161405',
        },
        founder: { '@id': `${AGNAA_SITE_URL}/#founder` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: '469 TNGOs Colony, Financial District, Gachibowli',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          postalCode: '500032',
          addressCountry: 'IN',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Project Inquiries & Consultation',
          telephone: AGNAA_PHONE_E164,
          email: AGNAA_EMAIL,
          url: `${AGNAA_SITE_URL}/start-project`,
          areaServed: 'IN',
          availableLanguage: ['en', 'te', 'hi'],
        },
        sameAs: AGNAA_SAME_AS,
      },
      {
        '@type': 'Person',
        '@id': `${AGNAA_SITE_URL}/#founder`,
        name: 'Ar. M. Sridhar Chauhan',
        honorificPrefix: 'Ar.',
        jobTitle: 'Principal Architect & Founder',
        url: `${AGNAA_SITE_URL}/about`,
        email: AGNAA_EMAIL,
        telephone: AGNAA_PHONE_E164,
        identifier: {
          '@type': 'PropertyValue',
          name: 'Council of Architecture India Registration',
          value: 'CA/2023/161405',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'School of Planning and Architecture, New Delhi (SPA Delhi)',
          sameAs: 'https://en.wikipedia.org/wiki/School_of_Planning_and_Architecture,_New_Delhi',
        },
        affiliation: [
          { '@id': `${AGNAA_SITE_URL}/#organization` },
          {
            '@type': 'Organization',
            name: 'Aga Khan Trust for Culture (AKTC)',
          },
        ],
        worksFor: { '@id': `${AGNAA_SITE_URL}/#organization` },
        knowsAbout: [
          'Residential & Villa Architecture in Hyderabad',
          'Healthcare, Hospital & Institutional Architecture',
          'Urban Design & Heritage Conservation',
          'Complete Design and Build Construction',
          'GHMC G.O. Ms. No. 168 Table-III & Table-IV High-Rise Rules',
          'G.O. Ms. No. 7 Stilt Parking Exemptions',
          'TG-bPASS & BuildNow Telangana Building Approvals',
          'Fire NOC & AAI Airport Height Clearance Hyderabad',
          'National Building Code of India (NBC 2026)',
          'Vastu & Ayadi Plot Orientation',
          'Offline On-Device Speech Software (AVA Voice Agent)',
        ],
      },
      {
        '@type': ['LocalBusiness', 'ArchitecturalService'],
        '@id': `${AGNAA_SITE_URL}/#localbusiness`,
        name: 'AGNAA Design Studio',
        url: AGNAA_SITE_URL,
        image: `${AGNAA_SITE_URL}/og-image.png`,
        telephone: AGNAA_PHONE_E164,
        email: AGNAA_EMAIL,
        priceRange: '₹1,700 - ₹2,400 per sq.ft',
        currenciesAccepted: 'INR',
        description: AGNAA_ENTITY_DESCRIPTION,
        parentOrganization: { '@id': `${AGNAA_SITE_URL}/#organization` },
        founder: { '@id': `${AGNAA_SITE_URL}/#founder` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: '469 TNGOs Colony, Financial District, Gachibowli',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          postalCode: '500032',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 17.4156,
          longitude: 78.3478,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '19:00',
          },
        ],
        areaServed: [
          'Hyderabad',
          'Financial District',
          'Gachibowli',
          'Kokapet',
          'Tellapur',
          'Jubilee Hills',
          'Banjara Hills',
          'Manikonda',
          'Mokila',
          'Shankarpally',
          'Vikarabad',
          'Telangana',
          'India',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Hyderabad Residential Design & Build Tiers (2026)',
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'Economic Construction Tier',
              price: '1700',
              priceCurrency: 'INR',
              unitText: 'per sq.ft',
              itemOffered: {
                '@type': 'Service',
                name: 'Economic Complete Design & Build',
                description:
                  'Clean plaster finish, durable vitrified tiles, UPVC windows, stage-by-stage payments, and direct supplier billing in Hyderabad.',
              },
            },
            {
              '@type': 'Offer',
              name: 'Standard Construction Tier',
              price: '2150',
              priceCurrency: 'INR',
              unitText: 'per sq.ft',
              itemOffered: {
                '@type': 'Service',
                name: 'Standard Complete Design & Build',
                description:
                  'Warm limestone facade, timber fins, slim glazing, upgraded fittings, stage-by-stage payments, and direct supplier billing.',
              },
            },
            {
              '@type': 'Offer',
              name: 'Premium Construction Tier',
              price: '2400',
              priceCurrency: 'INR',
              unitText: 'per sq.ft',
              itemOffered: {
                '@type': 'Service',
                name: 'Premium Complete Design & Build',
                description:
                  'Terracotta louvers, natural stone courts, rooftop deck, bespoke detailing, stage-by-stage payments, and direct supplier billing.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'GHMC, HMDA & TG-bPASS / BuildNow Approvals',
                description:
                  'Table-III low/mid-rise and Table-IV high-rise setback analysis, Fire NOC coordination, AAI height checks, and architectural submission drawings.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Healthcare, Institutional & Urban Design',
                description:
                  'Hospitals, university campuses, temple corridors, civic masterplans, and heritage conservation compliant with NBC 2026 norms.',
              },
            },
          ],
        },
      },
      {
        '@type': 'WebApplication',
        '@id': `${AGNAA_SITE_URL}/#plot-studio`,
        name: 'AGNAA 3D Plot, Cost & GHMC Setback Studio',
        url: `${AGNAA_SITE_URL}/start-project`,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Web Browser',
        isAccessibleForFree: true,
        provider: { '@id': `${AGNAA_SITE_URL}/#organization` },
        description:
          'Free interactive 3D plot configurator for Hyderabad homeowners: rotate 360°, snap orthographic angles with a ViewCube, draw irregular plot shapes, slide 1–10 floors, check GHMC G.O. Ms. 168 Table-III & Table-IV setbacks, Fire/AAI requirements, and estimate costs at ₹1,700 / ₹2,150 / ₹2,400 per sq.ft.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${AGNAA_SITE_URL}/#ava-voice-agent`,
        name: 'AVA — AGNAA Voice Agent',
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'Windows 10, Windows 11 (64-bit)',
        softwareVersion: '2.0',
        isAccessibleForFree: true,
        url: `${AGNAA_SITE_URL}/voice`,
        publisher: { '@id': `${AGNAA_SITE_URL}/#organization` },
        author: { '@id': `${AGNAA_SITE_URL}/#founder` },
        description:
          'Free, 100% offline Windows voice-to-text dictation and read-aloud software with zero cloud audio uploads.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
    ],
  };
}
