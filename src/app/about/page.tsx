import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import {
  AGNAA_EMAIL,
  AGNAA_PHONE_DISPLAY,
  AGNAA_PHONE_TEL,
  AGNAA_WHATSAPP_URL,
} from '@/lib/schema';

export const metadata: Metadata = {
  title: 'About AGNAA & Ar. M. Sridhar Chauhan | Architect in Hyderabad',
  description:
    'Meet Ar. M. Sridhar Chauhan (SPA New Delhi, COA CA/2023/161405), founder of AGNAA Design Studio in Financial District, Hyderabad — 114+ commissions, AKTC heritage work, design-and-build homes, hospitals, and free offline software.',
  alternates: {
    canonical: 'https://agnaa.in/about',
  },
  openGraph: {
    title: 'About AGNAA & Ar. M. Sridhar Chauhan | Architect in Hyderabad',
    description:
      'SPA New Delhi alumnus with Aga Khan Trust for Culture conservation experience, directing 114+ commissions across architecture, interiors, construction, and private local software.',
    url: 'https://agnaa.in/about',
    siteName: 'AGNAA Design Studio',
    type: 'profile',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA Design Studio — About' }],
  },
};

const TIMELINE = [
  {
    label: 'Education',
    title: 'School of Planning and Architecture (SPA), New Delhi',
    detail:
      'Trained in first-principles architectural thinking, climate-responsive planning, structural clarity, and civic urbanism at India’s premier national architecture institute.',
  },
  {
    label: 'Heritage & Craft',
    title: 'Aga Khan Trust for Culture (AKTC), New Delhi',
    detail:
      'Conservation detailing and garden-house work connected to Sunder Nursery and Humayun’s Tomb — learning lime masonry, stone joinery, and landscape proportion firsthand.',
  },
  {
    label: 'Registration',
    title: 'Council of Architecture — Reg. CA/2023/161405',
    detail:
      'Licensed architectural practice operating across Hyderabad, Telangana, and select commissions across India with statutory compliance under GHMC, HMDA, TG-bPASS, and NBC 2026.',
  },
  {
    label: 'Practice & Software',
    title: '114+ Commissions & Private Local Tools (2020–2026)',
    detail:
      'From hospitals, courtyard homes, campus interiors, and temple corridors to 12 free planning calculators, 54 published guides, and AVA — lifetime-free offline dictation for Windows.',
  },
] as const;

const PRINCIPLES = [
  {
    title: 'Drawn to be built',
    body: 'Every line on a plan is checked against real soil, structure, plumbing, sunlight, and budget before site work begins.',
  },
  {
    title: 'Stage-by-stage payments',
    body: 'For complete design-and-build projects, payments follow clear physical milestones. You inspect completed progress before releasing the next stage.',
  },
  {
    title: 'Direct material billing',
    body: 'Steel, cement, concrete, and major finishes are ordered directly from verified brands and dealers with original invoices shared with you — zero hidden contractor markup.',
  },
  {
    title: 'Privacy by default',
    body: 'Client drawings, site budgets, and contacts stay strictly confidential. Our software tools like AVA process audio 100% locally on your computer with zero cloud upload.',
  },
] as const;

export default function AboutPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://agnaa.in' },
      { '@type': 'ListItem', position: 2, name: 'About', item: 'https://agnaa.in/about' },
    ],
  };

  return (
    <div className="bg-white min-h-screen text-[#0B0C10] font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24 border-b border-black/[0.06]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
              About the Studio · Hyderabad
            </p>
            <h1 className="text-[clamp(38px,5.2vw,68px)] font-semibold tracking-[-0.04em] leading-[0.98]">
              Architecture grounded in clarity, craft, and honest execution.
            </h1>
            <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[#55575E] max-w-[60ch]">
              AGNAA Design Studio is founded and directed by{' '}
              <strong className="font-semibold text-[#0B0C10]">Ar. M. Sridhar Chauhan</strong>{' '}
              (School of Planning and Architecture, New Delhi · COA Reg.{' '}
              <span className="whitespace-nowrap font-medium text-[#0B0C10]">CA/2023/161405</span>
              ). Based in Financial District, Gachibowli, Hyderabad, the practice brings together
              architecture, interiors, urban design, construction supervision, and private local
              software under one roof.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/start-project"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[13.5px] font-medium transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/portfolio/2026"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-black/[0.12] hover:border-black/[0.3] text-[13.5px] font-medium text-[#0B0C10]"
              >
                <span>2026 Selected Works</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#F5F5F7] border border-black/[0.06] p-7 sm:p-8 space-y-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#6E6E73]">
              Studio Credentials
            </p>
            <dl className="divide-y divide-black/[0.08] text-[14px]">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Principal Architect</dt>
                <dd className="font-medium text-right">Ar. M. Sridhar Chauhan</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Registration</dt>
                <dd className="font-mono text-[13px] font-medium text-right">COA CA/2023/161405</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Alma Mater</dt>
                <dd className="font-medium text-right">SPA New Delhi</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Heritage Experience</dt>
                <dd className="font-medium text-right">Aga Khan Trust for Culture</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Commissions</dt>
                <dd className="font-medium text-right">114+ across India</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Studio Office</dt>
                <dd className="font-medium text-right">
                  469 TNGOs Colony, Financial District, Hyderabad 500032
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Languages</dt>
                <dd className="font-medium text-right">English, Telugu, Hindi</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Background */}
      <section className="bg-[#F5F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
              Background
            </p>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-semibold tracking-[-0.03em] leading-[1.06]">
              From monument conservation to modern Hyderabad homes.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TIMELINE.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white border border-black/[0.06] p-7 sm:p-8 space-y-2.5"
              >
                <p className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#1C1C72]">
                  {item.label}
                </p>
                <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{item.title}</h3>
                <p className="text-[14.5px] leading-[1.65] text-[#55575E]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-white border-b border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
              How we work
            </p>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-semibold tracking-[-0.03em] leading-[1.06]">
              Four commitments on every commission.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-t border-black/[0.12] pt-5 space-y-2">
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1C1C72] shrink-0" aria-hidden="true" />
                  <span>{p.title}</span>
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#55575E]">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where we work */}
      <section className="bg-[#F5F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
                Areas &amp; Services
              </p>
              <h2 className="text-[clamp(26px,3.2vw,38px)] font-semibold tracking-[-0.03em]">
                Local planning across Hyderabad &amp; Telangana.
              </h2>
            </div>
            <Link
              href="/architects"
              className="text-[13.5px] font-medium text-[#1C1C72] hover:underline underline-offset-4 inline-flex items-center gap-1"
            >
              <span>View all area &amp; service guides</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2.5 text-[13.5px]">
            {[
              { label: 'Financial District & Gachibowli', href: '/architects/financial-district-gachibowli' },
              { label: 'Kokapet & Tellapur', href: '/architects/kokapet-tellapur' },
              { label: 'Jubilee Hills & Banjara Hills', href: '/architects/jubilee-hills-banjara-hills' },
              { label: 'Mokila & Shankarpally', href: '/architects/mokila-shankarpally' },
              { label: 'Vikarabad District', href: '/architects/vikarabad' },
              { label: 'Hospital & Clinic Architecture', href: '/services/hospital-and-clinic-architecture' },
              { label: 'Custom Homes & Villas', href: '/services/home-and-villa-architects-hyderabad' },
              { label: 'GHMC & TG-bPASS Approvals', href: '/services/ghmc-tg-bpass-approvals' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/[0.08] hover:border-black/[0.25] text-[#0B0C10] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#1C1C72]" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center space-y-6">
          <h2 className="text-[clamp(28px,4vw,48px)] font-semibold tracking-[-0.035em] leading-[1.06]">
            Talk directly with Ar. M. Sridhar Chauhan.
          </h2>
          <p className="text-[15px] text-[#6E6E73]">
            469 TNGOs Colony, Financial District, Gachibowli, Hyderabad 500032 · Mon–Sat, 9 AM – 7 PM
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[14px] font-medium transition-colors"
            >
              <span>Start a Project Form</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={AGNAA_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full border border-black/[0.12] hover:border-black/[0.3] text-[#0B0C10] text-[14px] font-medium"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href={AGNAA_PHONE_TEL} className="px-4 py-3 text-[14px] font-medium text-[#1C1C72] hover:underline underline-offset-4">
              {AGNAA_PHONE_DISPLAY}
            </a>
            <a href={`mailto:${AGNAA_EMAIL}`} className="px-4 py-3 text-[14px] text-[#6E6E73] hover:text-[#0B0C10]">
              {AGNAA_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
