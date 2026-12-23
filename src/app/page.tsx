import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import {
  PORTFOLIO_2026_PROJECTS,
  PORTFOLIO_2026_VENTURES,
  PORTFOLIO_2026_PDF_URL,
  PORTFOLIO_2026_PDF_SIZE,
  PORTFOLIO_2026_PAGES,
} from '@/data/portfolio2026';
import {
  AgnaaLogoMark,
  VentureLogoMark,
} from '@/components/portfolio/Portfolio2026Marks';
import {
  ProjectIndexShowcase,
  type ShowcaseItem,
} from '@/components/portfolio/ProjectIndexShowcase';
import { AvaHero } from '@/components/home/AvaHero';

const WHATSAPP_URL = `https://wa.me/918826214348?text=${encodeURIComponent(
  'Hi Ar. Sridhar, I found AGNAA.in and would like to discuss a project.'
)}`;

const ARCHIVE_HIGHLIGHTS: ShowcaseItem[] = [
  {
    id: 'arch-sunder-nursery',
    href: '/design-studio/sunder-nursery-garden-house',
    title: 'Sunder Nursery Garden House',
    typology: 'Heritage Pavilion',
    location: 'New Delhi',
    year: '2021–2023',
    bucket: 'Archive',
    image: '/projects/manila/sunder-nursery-garden-house.webp',
    aspect: 'landscape',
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
    id: 'arch-nizamuddin',
    href: '/design-studio/nizamuddin-dargah-aga-khan',
    title: 'Nizamuddin Dargah Exhibit Film',
    typology: 'Museum Cinema',
    location: 'New Delhi',
    year: 'Ongoing',
    bucket: 'Archive',
    image: '/projects/nizamuddin-aktc-heritage.webp',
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

const DISCIPLINES = [
  {
    num: '01',
    name: 'Architecture & Construction',
    detail:
      'Healthcare facilities, private residences, renovations, and institutional buildings carried from feasibility and statutory drawings through site execution.',
  },
  {
    num: '02',
    name: 'Urbanism & Heritage',
    detail:
      'Sacred temple corridors, civic master plans, and conservation detailing informed by work with the Aga Khan Trust for Culture.',
  },
  {
    num: '03',
    name: 'Interiors & Bespoke Furniture',
    detail:
      'Executive suites, acoustic collaboration rooms, custom steel-and-glass desks, and solid timber joinery unified by clear geometry.',
  },
  {
    num: '04',
    name: 'Software & Offline AI',
    detail:
      'Private desktop tools, statutory calculators, and local artificial intelligence models engineered for speech, drafting, and reasoning.',
  },
];

export default function HomePage() {
  const showcaseItems: ShowcaseItem[] = [
    ...PORTFOLIO_2026_PROJECTS.map((p) => ({
      id: `2026-${p.slug}`,
      href: `/portfolio/2026/${p.slug}`,
      order: String(p.order).padStart(2, '0'),
      title: p.title,
      typology: p.typology,
      location: p.location,
      year: p.status === 'Interiors · 2026' ? '2026' : p.status,
      bucket: '2026' as const,
      image: p.coverImage,
      aspect: p.coverAspect,
    })),
    ...ARCHIVE_HIGHLIGHTS,
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F1126] font-sans antialiased">
      {/* Prominent AVA by AGNAA™ Hero right at the top on load */}
      <AvaHero>
        <div className="border-b border-white/10">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-14 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em]">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-white shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DA8FF]"
            >
              <span className="brightness-0 invert">
                <AgnaaLogoMark className="w-6 h-[18px]" />
              </span>
              <span className="font-semibold">AGNAA</span>
            </Link>

            <nav className="flex items-center gap-4 sm:gap-7 shrink-0" aria-label="Hero primary navigation">
              <Link href="/portfolio/2026" className="text-white/90 font-semibold hover:text-white transition-colors">
                2026
              </Link>
              <Link href="/design-studio" className="text-[#9AA3B8] hover:text-white transition-colors">
                Projects
              </Link>
              <Link href="/constructions" className="hidden sm:inline text-[#9AA3B8] hover:text-white transition-colors">
                Build
              </Link>
              <Link href="/calc" className="hidden md:inline text-[#9AA3B8] hover:text-white transition-colors">
                Tools
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white/[0.1] hover:bg-white/[0.18] border border-white/15 text-white transition-colors"
              >
                Inquire
              </a>
            </nav>
          </div>
        </div>
      </AvaHero>

      {/* Single Minimal Global Chrome (sticks smoothly once scrolled past AVA Hero) */}
      <header className="sticky top-0 z-40 border-b border-[#0F1126]/10 bg-white/92 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-14 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em]">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#0F1126] shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C72]"
          >
            <AgnaaLogoMark className="w-6 h-[18px]" />
            <span className="font-semibold">AGNAA</span>
          </Link>

          <nav className="flex items-center gap-4 sm:gap-7 shrink-0" aria-label="Primary navigation">
            <Link href="/portfolio/2026" className="text-[#0F1126] font-semibold hover:text-[#1C1C72] transition-colors">
              2026
            </Link>
            <Link href="/design-studio" className="text-[#5C6070] hover:text-[#0F1126] transition-colors">
              Projects
            </Link>
            <Link href="/constructions" className="hidden sm:inline text-[#5C6070] hover:text-[#0F1126] transition-colors">
              Build
            </Link>
            <Link href="/calc" className="hidden md:inline text-[#5C6070] hover:text-[#0F1126] transition-colors">
              Tools
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-[#0F1126] hover:bg-[#1C1C72] text-white transition-colors"
            >
              Inquire
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* 1. Quiet Editorial Hero */}
        <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-14 sm:pt-20 pb-16 sm:pb-24 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#646878]">
                Architecture &middot; Construction &middot; Interiors &middot; Software &middot; Hyderabad
              </div>
              <h2 className="text-[clamp(40px,5.6vw,78px)] font-semibold tracking-[-0.04em] leading-[0.98] text-[#0F1126]">
                Spaces drawn<br />to be built.
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <p className="text-sm sm:text-[15px] leading-[1.7] text-[#5C6070]">
                Directed by Ar. M. Sridhar Chauhan (SPA Delhi, COA Reg. CA/2023/161405) — designing buildings, interiors, and sovereign local tools from one studio in Hyderabad.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/portfolio/2026"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0F1126] hover:bg-[#1C1C72] text-white text-xs font-semibold transition-colors"
                >
                  <span>2026 Selected Works</span>
                  <ArrowUpRight size={14} />
                </Link>
                <a
                  href={PORTFOLIO_2026_PDF_URL}
                  download="AGNAA_2026_Selected_Works_Portfolio.pdf"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0F1126]/16 hover:border-[#1C1C72] text-[#0F1126] text-xs font-semibold transition-colors"
                >
                  <Download size={13} className="text-[#1C1C72]" />
                  <span>PDF ({PORTFOLIO_2026_PDF_SIZE})</span>
                </a>
              </div>
            </div>
          </div>

          {/* Single Uncluttered Hero Anchor (signage-free 2026 cover study) */}
          <Link
            href="/portfolio/2026/mixed-use-jali-study"
            className="block group space-y-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C72]"
          >
            <div className="w-full overflow-hidden bg-[#F6F5F1] border border-[#0F1126]/8">
              <img
                src="/projects/2026/p06-mixed-use-hero.webp"
                alt="Mixed-use architectural facade study with terracotta jali shading"
                decoding="async"
                className="w-full max-h-[66vh] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:transform-none"
              />
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#646878]">
              <span>Mixed-Use Jali Study &middot; Hyderabad</span>
              <span className="font-mono uppercase tracking-[0.14em] text-[10px]">
                2026 Edition &middot; {PORTFOLIO_2026_PAGES} pages
              </span>
            </div>
          </Link>
        </section>

        {/* 2. Interactive Projects Monograph (2026 Latest + Archive) */}
        <section
          id="projects"
          className="border-t border-[#0F1126]/10 bg-white scroll-mt-14"
        >
          <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-20 sm:py-28 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#646878]">
                  Selected Index
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.04]">
                  Projects
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C6070] max-w-xs">
                Point at or focus any project to preview its plate. All 2026 commissions lead first.
              </p>
            </div>

            <ProjectIndexShowcase items={showcaseItems} />
          </div>
        </section>

        {/* 3. Disciplines & Practice (Warm Paper) */}
        <section className="bg-[#F6F5F1] border-t border-[#0F1126]/8">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#646878]">
                Practice
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.08]">
                One studio,<br />four disciplines.
              </h2>
              <p className="text-sm leading-[1.7] text-[#5C6070] max-w-xs">
                Trained at the School of Planning and Architecture, New Delhi, with heritage conservation experience alongside the Aga Khan Trust for Culture.
              </p>
            </div>

            <ul className="lg:col-span-8 border-t border-[#0F1126]/18 divide-y divide-[#0F1126]/12">
              {DISCIPLINES.map((d) => (
                <li
                  key={d.num}
                  className="grid grid-cols-[28px_minmax(0,1fr)] md:grid-cols-[36px_220px_minmax(0,1fr)] gap-x-5 gap-y-1.5 py-6 items-baseline"
                >
                  <span className="text-[11px] font-mono font-bold text-[#1C1C72]">
                    {d.num}
                  </span>
                  <h3 className="text-base font-semibold text-[#0F1126]">
                    {d.name}
                  </h3>
                  <p className="col-start-2 md:col-start-auto text-sm leading-[1.65] text-[#5C6070]">
                    {d.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Software, Ventures & Offline AI (Exact Official Borderless Vector Marks) */}
        <section className="bg-white border-t border-[#0F1126]/10">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-20 sm:py-24 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#646878]">
                  Software, Ventures &amp; AI R&amp;D &middot; 2026
                </div>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em]">
                  Tools built in-house.
                </h2>
              </div>
              <Link
                href="/calc"
                className="text-xs font-mono uppercase tracking-[0.14em] text-[#1C1C72] hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                <span>Engineering Calculators</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <ul className="border-t border-[#0F1126]/15 divide-y divide-[#0F1126]/10">
              {PORTFOLIO_2026_VENTURES.map((v) => (
                <li
                  key={v.id}
                  className="grid grid-cols-[54px_minmax(0,1fr)] md:grid-cols-[60px_190px_minmax(0,1fr)_140px] gap-x-5 gap-y-1 py-5 items-center"
                >
                  <div className="flex items-center justify-center">
                    <VentureLogoMark id={v.id} />
                  </div>
                  <span className="text-sm font-semibold text-[#0F1126]">
                    {v.name}
                  </span>
                  <span className="col-start-2 md:col-start-auto text-xs sm:text-sm text-[#5C6070]">
                    {v.line}
                  </span>
                  <span className="hidden md:block text-[10px] font-mono uppercase tracking-[0.14em] text-[#646878] text-right">
                    {v.tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* Single Minimal Global Footer */}
      <footer className="bg-[#F6F5F1] border-t border-[#0F1126]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-14 flex flex-col md:flex-row justify-between gap-10 md:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <AgnaaLogoMark className="w-11 h-8" />
              <div>
                <div className="text-sm font-extrabold tracking-[0.22em] text-[#1C1C72]">
                  AGNAA
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#646878]">
                  Design Studio &amp; Constructions
                </div>
              </div>
            </div>
            <div className="text-xs text-[#5C6070] space-y-0.5">
              <div className="text-sm font-semibold text-[#0F1126]">
                Ar. M. Sridhar Chauhan
              </div>
              <div>Principal Architect &middot; SPA Delhi &middot; COA Reg. CA/2023/161405</div>
              <div className="text-[#646878] pt-1">&copy; 2026 AGNAA Design Studio</div>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-[#5C6070] md:text-right space-y-1.5">
            <div className="font-semibold text-[#0F1126]">
              469 TNGOs Colony, Financial District
            </div>
            <div>Gachibowli, Hyderabad 500032</div>
            <div>
              <a href="mailto:sridhar.ar@agnaa.in" className="hover:text-[#0F1126]">
                sridhar.ar@agnaa.in
              </a>
              {' '}&middot;{' '}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0F1126]"
              >
                +91 88262 14348
              </a>
            </div>
            <div className="pt-2 flex flex-wrap md:justify-end gap-5 text-[11px] font-mono uppercase tracking-[0.14em]">
              <Link href="/portfolio/2026" className="text-[#1C1C72] font-semibold hover:underline underline-offset-4">
                2026 Folio
              </Link>
              <Link href="/design-studio" className="hover:text-[#0F1126]">
                All Projects
              </Link>
              <Link href="/blog" className="hover:text-[#0F1126]">
                Journal
              </Link>
              <Link href="/calc" className="hover:text-[#0F1126]">
                Tools
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
