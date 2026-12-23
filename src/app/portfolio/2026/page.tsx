import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import {
  PORTFOLIO_2026_PROJECTS,
  PORTFOLIO_2026_ARCHIVE,
  PORTFOLIO_2026_VENTURES,
  PORTFOLIO_2026_PDF_URL,
  PORTFOLIO_2026_PDF_SIZE,
  PORTFOLIO_2026_PAGES,
} from '@/data/portfolio2026';
import {
  AgnaaLogoMark,
  VentureLogoMark,
} from '@/components/portfolio/Portfolio2026Marks';

export const metadata: Metadata = {
  title: 'Selected Works 2026 | AGNAA Design Studio',
  description:
    'Standalone 2026 portfolio of AGNAA Design Studio — healthcare architecture, private residences, renovations, campus interiors, software (AVA, SPARC, Fine8), and offline AI R&D.',
  alternates: { canonical: 'https://agnaa.in/portfolio/2026' },
  openGraph: {
    title: 'AGNAA Design Studio — Selected Works 2026',
    description:
      'Eight featured commissions active in 2026 with renders, live site progress, and downloadable 18-page PDF.',
    images: [{ url: '/projects/2026/p01-healthcare-hero.webp' }],
  },
};

const WHATSAPP_URL = `https://wa.me/918826214348?text=${encodeURIComponent(
  'Hi Ar. Sridhar, I reviewed the 2026 Selected Works portfolio on agnaa.in and would like to discuss a project.'
)}`;

export default function Portfolio2026Page() {
  return (
    <div className="min-h-screen bg-white text-[#0F1126] font-sans antialiased">
      {/* Minimal Sticky Chrome */}
      <header className="sticky top-0 z-40 border-b border-[#0F1126]/10 bg-white/95 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-14 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em]">
          <Link href="/" className="flex items-center gap-2.5 text-[#0F1126] shrink-0">
            <AgnaaLogoMark className="w-6 h-[18px]" />
            <span className="font-semibold">AGNAA</span>
            <span className="hidden sm:inline text-[#8A8E9E]">
              — Selected Works 2026
            </span>
          </Link>

          <nav className="flex items-center gap-4 sm:gap-6 shrink-0">
            <Link
              href="/design-studio"
              className="text-[#5C6070] hover:text-[#0F1126] transition-colors"
            >
              2020–2024 Archive
            </Link>
            <a
              href={PORTFOLIO_2026_PDF_URL}
              download="AGNAA_2026_Selected_Works_Portfolio.pdf"
              className="hidden md:inline-flex items-center gap-1.5 text-[#1C1C72] font-semibold hover:underline underline-offset-4"
            >
              <Download size={13} />
              <span>PDF ({PORTFOLIO_2026_PDF_SIZE})</span>
            </a>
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

      {/* Cover Band */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-12 sm:pt-16 pb-16 sm:pb-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8A8E9E]">
              Design Studio &amp; Constructions &middot; Hyderabad
            </div>
            <h1 className="text-5xl sm:text-7xl font-semibold tracking-[-0.04em] leading-[0.95] text-[#0F1126]">
              2026<br className="hidden sm:block" /> Selected Works
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PORTFOLIO_2026_PDF_URL}
              download="AGNAA_2026_Selected_Works_Portfolio.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0F1126] hover:bg-[#1C1C72] text-white text-xs font-semibold tracking-tight transition-colors"
            >
              <Download size={14} />
              <span>
                Download Folio PDF ({PORTFOLIO_2026_PAGES} pages &middot; {PORTFOLIO_2026_PDF_SIZE})
              </span>
            </a>
            <Link
              href="/design-studio"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#0F1126]/15 hover:border-[#1C1C72] text-xs font-semibold text-[#0F1126] transition-colors"
            >
              <span>View 2020–2024 Portfolio</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="w-full overflow-hidden bg-[#F6F5F1] border border-[#0F1126]/8">
          <img
            src="/projects/2026/p06-mixed-use-hero.webp"
            alt="Mixed-use architectural facade study with terracotta jali shading — AGNAA 2026 Selected Works cover"
            className="w-full max-h-[62vh] object-cover"
          />
        </div>
      </section>

      {/* Practice Overview & Index (Warm Paper) */}
      <section className="bg-[#F6F5F1] border-y border-[#0F1126]/8">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8E9E]">
              Practice Overview
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Spaces drawn<br />to be built.
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.7] text-[#5C6070] max-w-sm">
              AGNAA is an architecture and construction studio in Hyderabad led by Ar. M. Sridhar Chauhan. This standalone edition gathers selected commissions active through 2026 — kept separate from the 2020–2024 studio archive.
            </p>
            <div className="border-t border-[#0F1126]/12 pt-4 text-xs leading-[1.7] text-[#8A8E9E]">
              <strong className="text-[#0F1126] font-semibold block">
                Ar. M. Sridhar Chauhan
              </strong>
              Principal Architect &middot; SPA Delhi<br />
              COA Reg. CA/2023/161405<br />
              Financial District, Gachibowli, Hyderabad
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="border-t border-[#0F1126]/20 divide-y divide-[#0F1126]/12">
              {PORTFOLIO_2026_PROJECTS.map((p) => (
                <li key={p.slug}>
                  <a
                    href={`#project-${p.slug}`}
                    className="group grid grid-cols-[28px_minmax(0,1fr)_auto] md:grid-cols-[36px_minmax(0,1fr)_180px_130px] gap-x-4 py-4 items-baseline hover:text-[#1C1C72] transition-colors"
                  >
                    <span className="text-[11px] font-mono font-bold text-[#1C1C72]">
                      {String(p.order).padStart(2, '0')}
                    </span>
                    <span className="text-base font-semibold tracking-[-0.01em] group-hover:underline underline-offset-4">
                      {p.title}
                    </span>
                    <span className="hidden md:block text-xs text-[#5C6070]">
                      {p.typology}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#8A8E9E] text-right">
                      {p.status}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="pt-4 text-xs text-[#8A8E9E]">
              Additional 2026 studies, software (AVA, SPARC, Fine8), offline AI R&amp;D, and contact details follow below.
            </p>
          </div>
        </div>
      </section>

      {/* 8 Project Chapters — Alternating White & Warm Paper */}
      {PORTFOLIO_2026_PROJECTS.map((project, idx) => {
        const isWarm = idx % 2 === 1;
        const previewPlates = project.plates.slice(1);
        return (
          <section
            key={project.slug}
            id={`project-${project.slug}`}
            className={`scroll-mt-14 border-b border-[#0F1126]/8 ${
              isWarm ? 'bg-[#F6F5F1]' : 'bg-white'
            }`}
          >
            <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24 space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 overflow-hidden border border-[#0F1126]/8 bg-[#EFEFEB] flex items-center justify-center">
                  <img
                    src={project.coverImage}
                    alt={`${project.title} — ${project.typology}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`w-full ${
                      project.coverAspect === 'square'
                        ? 'max-h-[620px] object-contain'
                        : 'aspect-[16/10] object-cover'
                    }`}
                  />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.15em]">
                      <span className="font-bold text-[#1C1C72]">
                        {String(project.order).padStart(2, '0')}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#5C6070]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1C1C72]" />
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F1126]">
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5C6070] mt-1.5">
                        {project.typology} &middot; {project.location}
                      </p>
                    </div>

                    <p className="text-sm leading-[1.7] text-[#5C6070]">
                      {project.scope}
                    </p>
                  </div>

                  <dl className="border-t border-[#0F1126]/14 divide-y divide-[#0F1126]/10 text-xs">
                    {project.facts.map((fact) => (
                      <div key={fact.label} className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono uppercase tracking-[0.13em] text-[#8A8E9E] text-[10px]">
                          {fact.label}
                        </dt>
                        <dd className="font-semibold text-[#0F1126] text-right">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div>
                    <Link
                      href={`/portfolio/2026/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] font-semibold text-[#1C1C72] hover:underline underline-offset-4"
                    >
                      <span>Open Full Gallery ({project.plates.length} plates)</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {previewPlates.length > 0 && (
                <div
                  className={`grid grid-cols-1 gap-5 ${
                    previewPlates.length === 1
                      ? 'sm:grid-cols-1 max-w-2xl'
                      : previewPlates.length === 2
                      ? 'sm:grid-cols-2'
                      : previewPlates.length === 3
                      ? 'sm:grid-cols-3'
                      : 'sm:grid-cols-2 lg:grid-cols-4'
                  }`}
                >
                  {previewPlates.map((plate) => (
                    <Link
                      key={plate.src}
                      href={`/portfolio/2026/${project.slug}`}
                      className="group space-y-2 block"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden border border-[#0F1126]/8 bg-[#EFEFEB]">
                        <img
                          src={plate.src}
                          alt={plate.caption}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full ${
                            plate.aspect === 'portrait'
                              ? 'object-cover object-center'
                              : 'object-cover'
                          } group-hover:scale-[1.03] transition-transform duration-500`}
                        />
                      </div>
                      <p className="text-[11px] text-[#5C6070] leading-snug line-clamp-2">
                        {plate.caption}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Closing Archive, Software, Ventures, AI R&D & Contact (Warm Paper) */}
      <section className="bg-[#F6F5F1]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24 space-y-14">
          {/* Further Commissions 09–12 */}
          <div className="space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8E9E]">
              Also Active in 2026
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
              Further commissions &amp; studies
            </h2>

            <ul className="border-t border-[#0F1126]/20 divide-y divide-[#0F1126]/12">
              {PORTFOLIO_2026_ARCHIVE.map((row) => (
                <li
                  key={row.num}
                  className="grid grid-cols-[28px_minmax(0,1fr)_auto] md:grid-cols-[36px_minmax(0,1fr)_minmax(0,1.3fr)_150px_72px] gap-x-4 gap-y-1 py-3.5 items-baseline text-sm"
                >
                  <span className="text-[11px] font-mono font-bold text-[#1C1C72]">
                    {row.num}
                  </span>
                  <span className="font-semibold text-[#0F1126]">{row.title}</span>
                  <span className="hidden md:block text-[#5C6070] text-xs">
                    {row.scope}
                  </span>
                  <span className="hidden md:block text-[#5C6070] text-xs">
                    {row.location}
                  </span>
                  <span className="text-[11px] font-mono text-[#8A8E9E] text-right">
                    {row.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Software, Ventures & AI R&D — Borderless Official Vector Marks + Ultra-Thin Hairlines */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8E9E]">
              Software, Ventures &amp; AI R&amp;D &middot; 2026
            </div>

            <ul className="border-t border-[#0F1126]/15 divide-y divide-[#0F1126]/12">
              {PORTFOLIO_2026_VENTURES.map((v) => (
                <li
                  key={v.id}
                  className="grid grid-cols-[54px_minmax(0,1fr)] md:grid-cols-[60px_190px_minmax(0,1fr)_140px] gap-x-5 gap-y-1 py-4 items-center"
                >
                  <div className="flex items-center justify-center">
                    <VentureLogoMark id={v.id} />
                  </div>
                  <span className="text-sm font-semibold text-[#0F1126]">
                    {v.name}
                  </span>
                  <span className="col-start-2 md:col-start-auto text-xs sm:text-[13px] text-[#5C6070]">
                    {v.line}
                  </span>
                  <span className="hidden md:block text-[10px] font-mono uppercase tracking-[0.14em] text-[#8A8E9E] text-right">
                    {v.tag}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-[11px] text-[#8A8E9E] pt-2">
              Client names, exact site addresses, and commercial details are withheld in this general folio for privacy. Detailed drawings are shared privately on request.
            </p>
          </div>

          {/* Footer Contact */}
          <footer className="border-t border-[#0F1126]/20 pt-10 flex flex-col md:flex-row justify-between gap-8 md:items-end">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <AgnaaLogoMark className="w-12 h-9" />
                <div>
                  <div className="text-sm font-extrabold tracking-[0.22em] text-[#1C1C72]">
                    AGNAA
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8A8E9E]">
                    Design Studio &amp; Constructions
                  </div>
                </div>
              </div>
              <div className="text-xs text-[#5C6070] space-y-0.5">
                <div className="text-sm font-semibold text-[#0F1126]">
                  Ar. M. Sridhar Chauhan
                </div>
                <div>Principal Architect &middot; SPA Delhi &middot; COA Reg. CA/2023/161405</div>
                <div className="text-[#8A8E9E] pt-1">
                  &copy; 2026 AGNAA Design Studio
                </div>
              </div>
            </div>

            <div className="text-xs sm:text-sm text-[#5C6070] md:text-right space-y-1">
              <div className="font-semibold text-[#0F1126]">
                469 TNGOs Colony, Financial District
              </div>
              <div>Gachibowli, Hyderabad 500032</div>
              <div>
                <a href="mailto:sridhar.ar@agnaa.in" className="hover:text-[#0F1126]">
                  sridhar.ar@agnaa.in
                </a>
                {' '}&middot;{' '}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#0F1126]">
                  +91 88262 14348
                </a>
              </div>
              <div className="pt-1 flex md:justify-end gap-4 text-[11px] font-mono uppercase tracking-[0.14em]">
                <Link href="/design-studio" className="hover:text-[#1C1C72]">
                  2020–2024 Archive
                </Link>
                <a
                  href={PORTFOLIO_2026_PDF_URL}
                  download="AGNAA_2026_Selected_Works_Portfolio.pdf"
                  className="text-[#1C1C72] font-semibold hover:underline underline-offset-4"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
