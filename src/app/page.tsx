import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import {
  PORTFOLIO_2026_PROJECTS,
  PORTFOLIO_2026_PDF_URL,
  PORTFOLIO_2026_PDF_SIZE,
  PORTFOLIO_2026_PAGES,
} from '@/data/portfolio2026';
import { VentureLogoMark } from '@/components/portfolio/Portfolio2026Marks';
import {
  ProjectIndexShowcase,
  type ShowcaseItem,
} from '@/components/portfolio/ProjectIndexShowcase';
import { AvaSpotlightCard } from '@/components/home/AvaSpotlightCard';
import { AvaMark } from '@/components/AvaMark';
import { AVA_RELEASES } from '@/data/avaReleases';

const WHATSAPP_URL = `https://wa.me/918826214348?text=${encodeURIComponent(
  'Hi Ar. Sridhar, I found AGNAA.in and would like to discuss a project.'
)}`;

const ARCHIVE_HIGHLIGHTS: ShowcaseItem[] = [
  {
    id: 'arch-sunder-nursery',
    href: '/design-studio/sunder-nursery-garden-house',
    title: 'Sunder Nursery Garden House',
    typology: 'Heritage · AKTC',
    location: 'New Delhi',
    year: '2021–2023',
    bucket: 'Archive',
    image: '/projects/manila/sunder-nursery-garden-house.webp',
    aspect: 'landscape',
    signature: true,
  },
  {
    id: 'arch-yadagirigutta',
    href: '/design-studio/yadagirigutta-telangana-cm',
    title: 'Yadagirigutta Temple Corridor',
    typology: 'Urban Masterplan',
    location: 'Telangana',
    year: '2020–2021',
    bucket: 'Archive',
    image: '/projects/yadagirigutta-temple-hilltown.webp',
    aspect: 'landscape',
    signature: true,
  },
  {
    id: 'arch-nizamuddin',
    href: '/design-studio/nizamuddin-dargah-aga-khan',
    title: 'Nizamuddin Dargah Exhibit Film',
    typology: 'Heritage · AKTC',
    location: 'New Delhi',
    year: 'Ongoing',
    bucket: 'Archive',
    image: '/projects/nizamuddin-aktc-heritage.webp',
    aspect: 'landscape',
    signature: true,
  },
  {
    id: 'arch-thub',
    href: '/design-studio/thub-incubation-campus',
    title: 'T-Hub Phase II Campus',
    typology: 'Institutional',
    location: 'Hyderabad',
    year: '2020–2022',
    bucket: 'Archive',
    image: '/projects/thub-perspective.webp',
    aspect: 'landscape',
  },
  {
    id: 'arch-balinese-villa',
    href: '/design-studio/balinese-resort-villa',
    title: 'Tropical Resort Villa & Pavilion',
    typology: 'Hospitality',
    location: 'Eco-Resort Belt',
    year: '2023–2024',
    bucket: 'Archive',
    image: '/projects/manila/balinese-luxury-resort-villa-exterior.webp',
    aspect: 'landscape',
  },
  {
    id: 'arch-stair-atrium',
    href: '/design-studio/sculptural-stair-atrium',
    title: 'Teak Staircase Atrium',
    typology: 'Bespoke Joinery',
    location: 'Private Villa',
    year: '2023',
    bucket: 'Archive',
    image: '/projects/manila/double-height-sculptural-atrium-lobby.webp',
    aspect: 'landscape',
  },
];

const METRICS = [
  { value: '114+', label: 'Commissions across India' },
  { value: '2020–2026', label: 'Active architectural practice' },
  { value: '4', label: 'Core studio disciplines' },
  { value: '0 bytes', label: 'Cloud audio uploaded in AVA' },
] as const;

const DISCIPLINES = [
  {
    num: '01',
    name: 'Architecture & Construction',
    detail:
      'Healthcare facilities, private residences, renovations, and institutional buildings carried from feasibility through site execution.',
  },
  {
    num: '02',
    name: 'Urbanism & Heritage',
    detail:
      'Temple corridors, civic masterplans, and conservation detailing informed by work alongside the Aga Khan Trust for Culture.',
  },
  {
    num: '03',
    name: 'Interiors & Bespoke Joinery',
    detail:
      'Executive suites, acoustic rooms, custom steel-and-glass desks, and solid timber joinery unified by clear geometry.',
  },
  {
    num: '04',
    name: 'Software & Offline AI',
    detail:
      'Private desktop software, web platforms, and local AI models engineered for speech, drafting, and everyday clarity.',
  },
] as const;

const SITE_PLATES = [
  {
    src: '/projects/2026/p01-healthcare-site.webp',
    alt: 'Gayatri Hospital masonry arches and roof hoist on site',
    title: 'Gayatri Hospital',
    detail: 'Masonry arches, circular openings & roof hoist · Telangana',
    href: '/portfolio/2026/terracotta-healthcare-facility',
  },
  {
    src: '/projects/2026/p03-hilltown-site-wide.webp',
    alt: 'Hilltown Stilt+2 Residence cast RCC footings and column grid on site',
    title: 'Hilltown Stilt+2 Residence',
    detail: 'Cast RCC footings & column starter grid · Vikarabad',
    href: '/portfolio/2026/hilltown-stilt-2-residence',
  },
] as const;

const ECOSYSTEM_CARDS = [
  {
    id: 'sparc' as const,
    name: 'SPARC',
    tag: 'Web Platform',
    line: 'Professional knowledge network for creative practitioners, starting with the SPA alumni community.',
    href: 'https://spaarc.in',
    external: true,
    cta: 'Visit spaarc.in',
  },
  {
    id: 'fine8' as const,
    name: 'Fine8',
    tag: 'Mobile & Web',
    line: 'Calm, private life-design app turning daily habits, focus, and reflection into a visible rhythm.',
    href: 'https://fine8.life',
    external: true,
    cta: 'Visit fine8.life',
  },
  {
    id: 'offline-ai' as const,
    name: 'Offline AI Models',
    tag: 'Local AI R&D',
    line: 'Private, on-device artificial intelligence engineered for local speech, drafting, and reasoning.',
    href: '/voice',
    external: false,
    cta: 'Explore AVA',
  },
] as const;

export default function HomePage() {
  const showcaseItems: ShowcaseItem[] = [
    ...PORTFOLIO_2026_PROJECTS.map((p) => ({
      id: `2026-${p.slug}`,
      href: `/portfolio/2026/${p.slug}`,
      order: String(p.order).padStart(2, '0'),
      title: p.slug === 'terracotta-healthcare-facility' ? 'Gayatri Hospital' : p.title,
      typology: p.typology,
      location: p.location,
      year: p.status === 'Interiors · 2026' ? '2026' : p.status,
      bucket: '2026' as const,
      image: p.coverImage,
      aspect: p.coverAspect,
      signature: p.slug === 'terracotta-healthcare-facility',
      cropTop: p.slug === 'terracotta-healthcare-facility',
    })),
    ...ARCHIVE_HIGHLIGHTS,
  ];

  return (
    <div className="bg-white text-[#0B0C10] font-sans antialiased">
      {/* Calm New Year 2027 Maintenance Ribbon */}
      <div
        role="status"
        aria-live="polite"
        className="w-full bg-[#F5F5F7] border-b border-black/[0.06]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-2.5 text-center text-[12px] leading-[1.45] text-[#0B0C10]">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
            <span className="inline-flex items-center gap-1.5 font-semibold tracking-[-0.01em] whitespace-nowrap">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#2264E5] shrink-0"
                aria-hidden="true"
              />
              AGNAA — Under Maintenance
            </span>
            <span className="text-[#6E6E73]">
              · Site is under update for New Year 2027
            </span>
          </p>
        </div>
      </div>

      {/* Act I — Split Hero featuring Gayatri Hospital (full uncut square frame) */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-10 sm:pt-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 lg:pt-6 space-y-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
              Hyderabad · Architecture · Construction · Interiors · Software
            </p>
            <h1 className="text-[clamp(44px,5.8vw,78px)] font-semibold tracking-[-0.045em] leading-[0.96] text-[#0B0C10]">
              Spaces drawn
              <br />
              to be built.
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#6E6E73] max-w-[42ch]">
              Ar. M. Sridhar Chauhan · SPA New Delhi ·{' '}
              <span className="whitespace-nowrap">COA CA/2023/161405</span>
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/portfolio/2026"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[13px] font-medium transition-colors"
              >
                <span>Explore 2026 Works</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href={PORTFOLIO_2026_PDF_URL}
                download="AGNAA_2026_Selected_Works_Portfolio.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-black/[0.12] hover:border-black/[0.3] text-[#0B0C10] text-[13px] font-medium transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#1C1C72]" aria-hidden="true" />
                <span>Portfolio PDF ({PORTFOLIO_2026_PDF_SIZE})</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 text-[13px] font-medium text-[#1C1C72] hover:underline underline-offset-4"
              >
                <span>Start a project</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-4 border-t border-black/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#6E6E73]">
              <span className="font-mono uppercase tracking-[0.14em] text-[10.5px] text-[#0B0C10]">
                Icons
              </span>
              <Link href="/portfolio/2026/terracotta-healthcare-facility" className="hover:text-[#0B0C10] transition-colors">
                Gayatri Hospital
              </Link>
              <Link href="/design-studio/sunder-nursery-garden-house" className="hover:text-[#0B0C10] transition-colors">
                Sunder Nursery · AKTC
              </Link>
              <Link href="/design-studio/yadagirigutta-telangana-cm" className="hover:text-[#0B0C10] transition-colors">
                Yadagirigutta
              </Link>
              <Link href="/design-studio/nizamuddin-dargah-aga-khan" className="hover:text-[#0B0C10] transition-colors">
                Nizamuddin Dargah
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Link
              href="/portfolio/2026/terracotta-healthcare-facility"
              className="block group space-y-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C72]"
            >
              <div className="w-full max-w-[600px] lg:ml-auto aspect-square overflow-hidden rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
                <img
                  src="/projects/2026/p01-healthcare-hero.webp"
                  alt="Gayatri Hospital — terracotta Caduceus jali screen and brick arch facade"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                />
              </div>
              <div className="max-w-[600px] lg:ml-auto flex flex-wrap items-baseline justify-between gap-2 text-[12px] text-[#6E6E73] px-0.5">
                <span className="font-medium text-[#0B0C10]">Gayatri Hospital · Telangana</span>
                <span className="font-mono uppercase tracking-[0.14em] text-[10.5px]">
                  Under Construction · 2026 Edition ({PORTFOLIO_2026_PAGES} pp)
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Act II — Quiet Metrics Strip */}
      <section className="border-y border-black/[0.08] bg-white" aria-label="Studio facts">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 sm:py-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {METRICS.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="text-[clamp(28px,3.2vw,42px)] font-semibold tracking-[-0.035em] leading-none text-[#0B0C10] tabular-nums">
                {m.value}
              </div>
              <div className="text-[13px] text-[#6E6E73]">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Act III — Selected Works (Gallery / Index switcher) */}
      <section id="projects" className="bg-white scroll-mt-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
                Portfolio
              </p>
              <h2 className="text-[clamp(32px,4.2vw,52px)] font-semibold tracking-[-0.035em] leading-[1.02] text-[#0B0C10]">
                Selected Works
              </h2>
            </div>
            <p className="text-[14px] text-[#6E6E73] max-w-[36ch]">
              Signature commissions lead first — Gayatri Hospital, Sunder Nursery (AKTC), Yadagirigutta, and Nizamuddin Dargah.
            </p>
          </div>

          <ProjectIndexShowcase items={showcaseItems} />
        </div>
      </section>

      {/* Act IV — Practice (#F5F5F7 band) */}
      <section className="bg-[#F5F5F7] border-t border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
              Practice
            </p>
            <h2 className="text-[clamp(30px,3.8vw,48px)] font-semibold tracking-[-0.035em] leading-[1.04] text-[#0B0C10]">
              One studio.
              <br />
              Four disciplines.
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#6E6E73] max-w-[40ch]">
              Founded by Ar. M. Sridhar Chauhan (School of Planning and Architecture, New Delhi), with conservation experience alongside the Aga Khan Trust for Culture at Sunder Nursery and Humayun&apos;s Tomb.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 pt-2">
            {DISCIPLINES.map((d) => (
              <div
                key={d.num}
                className="border-t border-black/[0.12] pt-5 space-y-2.5"
              >
                <span className="text-[11px] font-mono font-semibold text-[#1C1C72]">
                  {d.num}
                </span>
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
                  {d.name}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#6E6E73]">
                  {d.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Act V — Constructions (Build) */}
      <section className="bg-white border-t border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
                Build
              </p>
              <h2 className="text-[clamp(30px,3.8vw,48px)] font-semibold tracking-[-0.035em] leading-[1.04] text-[#0B0C10]">
                Drawn. Approved. Built.
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#6E6E73]">
                Design and site execution under one roof — milestone gates, live photo documentation, and zero-markup material transparency.
              </p>
            </div>
            <Link
              href="/constructions"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-black/[0.12] hover:border-black/[0.3] text-[13px] font-medium text-[#0B0C10] whitespace-nowrap self-start sm:self-auto transition-colors"
            >
              <span>How we build</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SITE_PLATES.map((plate) => (
              <Link
                key={plate.href}
                href={plate.href}
                className="group block space-y-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C72]"
              >
                <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
                  <img
                    src={plate.src}
                    alt={plate.alt}
                    decoding="async"
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </div>
                <div className="space-y-0.5 px-0.5">
                  <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#0B0C10] group-hover:text-[#1C1C72] transition-colors">
                    {plate.title}
                  </h3>
                  <p className="text-[13px] text-[#6E6E73]">{plate.detail}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Act VI — Ecosystem (Tools built in-house, featuring AVA) */}
      <section className="bg-white border-t border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-10">
          <div className="space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
              Ecosystem
            </p>
            <h2 className="text-[clamp(30px,3.8vw,48px)] font-semibold tracking-[-0.035em] leading-[1.04] text-[#0B0C10]">
              Tools built in-house.
            </h2>
          </div>

          {/* Flagship wide AVA card — pure Apple ceramic light surface */}
          <div className="rounded-3xl bg-[#F5F5F7] border border-black/[0.06] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-10 rounded-xl bg-white border border-black/[0.07] shadow-[0_6px_18px_rgba(11,12,16,0.06)] flex items-center justify-center shrink-0">
                  <AvaMark className="w-10 h-5" label="AVA mark" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#6E6E73]">
                    Desktop Software · {AVA_RELEASES.version}
                  </div>
                  <div className="text-[15px] font-semibold text-[#0B0C10]">
                    AVA — AGNAA Voice Agent
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-[clamp(28px,3.2vw,42px)] font-semibold tracking-[-0.035em] leading-[1.02] text-[#0B0C10]">
                  Speak. Paste.{' '}
                  <span className="bg-gradient-to-r from-[#2264E5] to-[#6B25D6] bg-clip-text text-transparent">
                    Private.
                  </span>
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#6E6E73] max-w-[36ch]">
                  When your PC can do it, why pay online with compromised privacy?
                </p>
              </div>

              <div className="inline-flex items-center gap-2 text-[12px] font-mono text-[#0B0C10]">
                <kbd className="px-2.5 py-1 rounded-lg bg-white border border-black/[0.1] shadow-[0_1px_2px_rgba(11,12,16,0.06)] font-semibold">
                  Ctrl + Win
                </kbd>
                <span className="text-[#6E6E73]">Hold. Speak. Release.</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={AVA_RELEASES.windowsWeb.url}
                  download={AVA_RELEASES.windowsWeb.filename}
                  style={{
                    backgroundImage: 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)',
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium text-white hover:brightness-110 transition-all"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download for Windows</span>
                </a>
                <Link
                  href="/voice"
                  className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-white border border-black/[0.08] hover:border-black/[0.2] text-[13px] font-medium text-[#0B0C10] transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 p-4 sm:p-6 lg:pl-0">
              <div className="w-full aspect-video rounded-2xl overflow-hidden bg-white border border-black/[0.07] shadow-[0_18px_48px_rgba(11,12,16,0.08)]">
                <video
                  src="/ava-release/04-ava-v2-apple-film.mp4"
                  poster="/ava-release/01-ava-v2-apple-hero.png"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="AVA v2 product launch film"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3 Equal Ecosystem Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ECOSYSTEM_CARDS.map((card) => {
              const inner = (
                <div className="h-full rounded-2xl bg-[#F5F5F7] border border-black/[0.06] hover:border-black/[0.16] p-7 flex flex-col justify-between gap-8 transition-colors">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="h-9 flex items-center">
                        <VentureLogoMark id={card.id} />
                      </div>
                      <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
                        {card.tag}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
                        {card.name}
                      </h3>
                      <p className="text-[14px] leading-[1.6] text-[#6E6E73]">
                        {card.line}
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1C1C72] group-hover:underline underline-offset-4">
                    <span>{card.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </div>
              );

              return card.external ? (
                <a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full"
                >
                  {inner}
                </a>
              ) : (
                <Link key={card.id} href={card.href} className="group block h-full">
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Act VII — Research & Foundation (#F5F5F7 band) */}
      <section className="bg-[#F5F5F7] border-t border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-24 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/blog"
            className="group rounded-3xl bg-white border border-black/[0.06] hover:border-black/[0.16] p-8 sm:p-10 flex flex-col justify-between gap-10 transition-colors"
          >
            <div className="space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
                Research Journal
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0B0C10]">
                First-principles architecture, written down.
              </h2>
              <p className="text-[14.5px] leading-[1.6] text-[#6E6E73] max-w-[42ch]">
                11 published essays covering structural physics, human ergonomics, climate response, and Indian building systems.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1C1C72] group-hover:underline underline-offset-4">
              <span>Read Journal</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/foundation"
            className="group rounded-3xl bg-white border border-black/[0.06] hover:border-black/[0.16] p-8 sm:p-10 flex flex-col justify-between gap-10 transition-colors"
          >
            <div className="space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
                AGNAA Foundation
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0B0C10]">
                Public knowledge &amp; open local tools.
              </h2>
              <p className="text-[14.5px] leading-[1.6] text-[#6E6E73] max-w-[42ch]">
                Civic research spanning urban canopy, building literacy, heritage stewardship, and lifetime-free private software.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1C1C72] group-hover:underline underline-offset-4">
              <span>Explore Foundation</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* Act VIII — Closing Invitation */}
      <section className="bg-white border-t border-black/[0.06]">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-24 sm:py-32 text-center space-y-8">
          <h2 className="text-[clamp(32px,4.8vw,58px)] font-semibold tracking-[-0.04em] leading-[1.02] text-[#0B0C10]">
            Have a site, a building, or an idea worth building?
          </h2>
          <p className="text-[15px] text-[#6E6E73]">
            Accepting select 2027 commissions · Full website refresh launching New Year 2027.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[14px] font-medium transition-colors"
            >
              <span>Start on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="mailto:sridhar.ar@agnaa.in"
              className="inline-flex items-center px-6 py-3 rounded-full border border-black/[0.12] hover:border-black/[0.3] text-[#0B0C10] text-[14px] font-medium transition-colors"
            >
              sridhar.ar@agnaa.in
            </a>
          </div>
        </div>
      </section>

      {/* Closable AVA — AGNAA Voice Agent card (desktop open, mobile collapsed to header pill) */}
      <AvaSpotlightCard />
    </div>
  );
}
