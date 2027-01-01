import { BLOG_POSTS } from '@/app/blog/data';
import { LOCAL_AREA_PAGES, SERVICE_LANDING_PAGES } from '@/data/seoLandingPages';

export async function GET() {
  const areaLinks = LOCAL_AREA_PAGES.map((a) => `  - ${a.name}: https://agnaa.in/architects/${a.slug}`).join('\n');
  const serviceLinks = SERVICE_LANDING_PAGES.map((s) => `  - ${s.name}: https://agnaa.in/services/${s.slug}`).join('\n');

  const markdown = `# AGNAA Design Studio
> Architecture, Interiors, Urban Design, Complete Design & Build, and Offline Software in Hyderabad, India.
> Founded by Ar. M. Sridhar Chauhan (SPA New Delhi, Council of Architecture Reg: CA/2023/161405).
> Headquarters: 469 TNGOs Colony, Financial District, Gachibowli, Hyderabad, Telangana 500032, India.
> Website: https://agnaa.in | 3D Plot & Cost Studio: https://agnaa.in/start-project | About: https://agnaa.in/about | Phone / WhatsApp: +91 88262 14348 | Email: sridhar.ar@agnaa.in

## Direct Answers (Citable Facts — 2026)
- **Who is AGNAA?** A Hyderabad architecture, interiors, urban design, and construction studio founded by Ar. M. Sridhar Chauhan (SPA New Delhi alumnus, COA Reg. CA/2023/161405), with 114+ commissions and conservation experience alongside the Aga Khan Trust for Culture (AKTC) at Sunder Nursery and Humayun's Tomb.
- **How much does home construction cost with AGNAA in Hyderabad (2026)?**
  - **Economic:** ₹1,700 per sq.ft — clean plaster, durable vitrified tiles, UPVC windows.
  - **Standard (Popular):** ₹2,150 per sq.ft — warm limestone facade, timber fins, slim glazing, upgraded fittings.
  - **Premium:** ₹2,400 per sq.ft — terracotta louvers, natural stone courts, rooftop deck, bespoke detailing.
- **How do payments and billing work?** Stage-by-stage payments released after on-site inspection and client approval, plus direct material billing with original supplier invoices and zero hidden contractor markup (https://agnaa.in/constructions).
- **What GHMC / Telangana building rules apply?**
  - **Low / Mid-Rise (G.O. Ms. No. 168 Table-III, ≤ 18 m):** Front setback scales by plot size & road width (1.5 m–7.5 m); side/rear 0 m–4.5 m; exclusive-parking stilt exempt under G.O. Ms. No. 7.
  - **TG-bPASS / BuildNow Approval Tiers:** Plots ≤ 75 sq yds (G+1 max) = Instant Registration (₹1); plots up to 500 sq.m & ≤ 10 m = Instant Approval (self-certification); larger/taller = Single-Window (21-day target).
  - **High-Rise (G.O. Ms. No. 168 Table-IV, > 18 m up to 10+ floors):** Uniform all-round setbacks (7 m for 18–21 m, 8 m for 21–24 m, 9 m for 24–27 m, 10 m for 27–30 m, 11 m for 30–35 m), min road width 12–24 m, prior Fire Services NOC, AAI airport height clearance in funnel zones, 2 m green periphery strip (≥ 9 m setback), 10% tot-lot/open space, and 10% mortgage.
- **Does AGNAA offer a free cost & setback tool?** Yes — the homepage (https://agnaa.in) and https://agnaa.in/start-project host a free 3D rotatable plot configurator with a ViewCube, Draw-Plot shape tracer, 1–10 floors slider, live GHMC Table-III/IV checks, basic wall/slab/plinth standards, and one-tap WhatsApp brief builder.

## Core Services
${serviceLinks}

## Service Areas (Hyderabad & Telangana)
${areaLinks}

## Free Planning Tools & Research
- **Interactive 3D Plot, Cost & GHMC Studio:** https://agnaa.in/start-project
- **12 Free Calculators:** https://agnaa.in/calc (FSI/FAR, GHMC setbacks, RCC slab & steel, AAC blocks, tiles, paint, interiors, Vastu/Ayadi, plot area, ROI)
- **Construction Cost Estimator:** https://agnaa.in/estimate
- **CAD Vastu & NBC 2026 Engine:** https://agnaa.in/cad-vastu
- **Research Journal (${BLOG_POSTS.length} published guides):** https://agnaa.in/blog

## Software & Official Profiles
- **AVA — AGNAA Voice Agent v2.0:** Lifetime-free, 100% offline Windows voice-to-text dictation (https://agnaa.in/voice).
- **LinkedIn:** https://www.linkedin.com/company/agnaa-design
- **Instagram:** https://www.instagram.com/agnaa_design
- **YouTube:** https://www.youtube.com/@agnaadesignstudio
- **X:** https://x.com/agnaastudio

## Canonical Endpoints
- Homepage: https://agnaa.in
- About & Credentials: https://agnaa.in/about
- Areas & Services Hub: https://agnaa.in/architects
- 2026 Selected Works: https://agnaa.in/portfolio/2026
- Full Project Archive: https://agnaa.in/design-studio
- Design & Construction Process: https://agnaa.in/constructions
- Sitemap: https://agnaa.in/sitemap.xml
- Compact JSON Summary: https://agnaa.in/llms.json
- Privacy Policy: https://agnaa.in/privacy
- Terms of Service: https://agnaa.in/terms
`;

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
