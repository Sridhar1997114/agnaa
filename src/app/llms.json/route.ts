import { BLOG_POSTS } from '@/app/blog/data';
import { LOCAL_AREA_PAGES, SERVICE_LANDING_PAGES } from '@/data/seoLandingPages';
import { AGNAA_ENTITY_DESCRIPTION, AGNAA_SAME_AS } from '@/lib/schema';

export async function GET() {
  const summary = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ArchitecturalService'],
    name: 'AGNAA Design Studio',
    alternateName: ['AGNAA', 'AGNAA Foundation'],
    url: 'https://agnaa.in',
    logo: 'https://agnaa.in/apple-touch-icon.png',
    image: 'https://agnaa.in/og-image.png',
    description: AGNAA_ENTITY_DESCRIPTION,
    telephone: '+91-8826214348',
    email: 'sridhar.ar@agnaa.in',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '469 TNGOs Colony, Financial District, Gachibowli',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      postalCode: '500032',
      addressCountry: 'IN',
    },
    founder: {
      '@type': 'Person',
      name: 'Ar. M. Sridhar Chauhan',
      jobTitle: 'Principal Architect & Founder',
      identifier: 'CA/2023/161405',
      alumniOf: 'School of Planning and Architecture, New Delhi (SPA Delhi)',
    },
    sameAs: AGNAA_SAME_AS,
    pricing2026INRPerSqFt: {
      economic: 1700,
      standard: 2150,
      premium: 2400,
    },
    paymentModel: 'Stage-by-stage payments after inspection + direct material billing with original supplier invoices',
    interactiveTools: {
      plot3DStudio: 'https://agnaa.in/start-project',
      calculators: 'https://agnaa.in/calc',
      cadVastu: 'https://agnaa.in/cad-vastu',
      costEstimator: 'https://agnaa.in/estimate',
    },
    services: SERVICE_LANDING_PAGES.map((s) => ({
      name: s.name,
      url: `https://agnaa.in/services/${s.slug}`,
    })),
    serviceAreas: LOCAL_AREA_PAGES.map((a) => ({
      name: a.name,
      url: `https://agnaa.in/architects/${a.slug}`,
    })),
    endpoints: {
      sitemap: 'https://agnaa.in/sitemap.xml',
      llms_txt: 'https://agnaa.in/llms.txt',
      llms_json: 'https://agnaa.in/llms.json',
      llms_full_txt: 'https://agnaa.in/llms-full.txt',
      llms_full_json: 'https://agnaa.in/llms-full.json',
      about: 'https://agnaa.in/about',
      architects_hub: 'https://agnaa.in/architects',
      start_project: 'https://agnaa.in/start-project',
      portfolio_2026: 'https://agnaa.in/portfolio/2026',
      design_studio: 'https://agnaa.in/design-studio',
      constructions: 'https://agnaa.in/constructions',
      calculators: 'https://agnaa.in/calc',
      cad_vastu: 'https://agnaa.in/cad-vastu',
      cost_estimator: 'https://agnaa.in/estimate',
      journal: 'https://agnaa.in/blog',
      voice_agent: 'https://agnaa.in/voice',
      foundation: 'https://agnaa.in/foundation',
      privacy: 'https://agnaa.in/privacy',
      terms: 'https://agnaa.in/terms',
    },
    metrics: {
      commissions: '114+',
      publishedGuides: BLOG_POSTS.length,
      calculators: 12,
      areaGuides: LOCAL_AREA_PAGES.length,
      servicePages: SERVICE_LANDING_PAGES.length,
    },
  };

  return new Response(JSON.stringify(summary, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
