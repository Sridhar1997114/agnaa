'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download, Search } from 'lucide-react';
import {
  BENTO_SHOWCASES,
  MASTER_STUDIO_REGISTRY,
  CATEGORIES,
  DisciplineType,
  StudioProject,
} from '@/data/studioProjects';
import { OPEN_STUDIO_TOOLS } from '@/data/openTools';
import {
  PORTFOLIO_2026_PDF_URL,
  PORTFOLIO_2026_PDF_SIZE,
  PORTFOLIO_2026_PROJECTS,
} from '@/data/portfolio2026';
import { AgnaaLogoMark } from '@/components/portfolio/Portfolio2026Marks';

type ArchiveYearFilter = 'All Years' | '2023–2024' | '2020–2022' | 'Ongoing';

const ARCHIVE_YEAR_TABS: ArchiveYearFilter[] = ['All Years', '2023–2024', '2020–2022', 'Ongoing'];

const ARCHIVE_YEAR_META: Record<
  Exclude<ArchiveYearFilter, 'All Years'>,
  { label: string; subtitle: string }
> = {
  '2023–2024': { label: '2023–2024', subtitle: 'Villas, Towers, Commercial & Interiors' },
  '2020–2022': { label: '2020–2022', subtitle: 'Civic Masterplans, Heritage, Healthcare & Tools' },
  Ongoing: { label: 'Ongoing', subtitle: 'Multi-Year Films, Software & Systems' },
};

function getArchiveBucket(year: string): Exclude<ArchiveYearFilter, 'All Years'> {
  const y = year.trim();
  if (y.includes('Present') || (y.includes('2026') && (y.includes('–') || y.includes('-')))) {
    return 'Ongoing';
  }
  if (y.includes('2024') || y.endsWith('2023') || y === '2023') {
    return '2023–2024';
  }
  return '2020–2022';
}

const WHATSAPP_URL = `https://wa.me/918826214348?text=${encodeURIComponent(
  'Hi Ar. Sridhar, I was reviewing the AGNAA Studio Archive on agnaa.in and would like to discuss a project.'
)}`;

export default function DesignStudioPage() {
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineType>('All Disciplines');
  const [activeYear, setActiveYear] = useState<ArchiveYearFilter>('All Years');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const sourceList = useMemo(() => {
    const raw = showAll ? MASTER_STUDIO_REGISTRY : BENTO_SHOWCASES;
    const seen = new Set<string>();
    return raw.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [showAll]);

  const filteredArchive = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return sourceList.filter((item) => {
      const matchesDiscipline =
        activeDiscipline === 'All Disciplines' || item.discipline === activeDiscipline;
      const matchesYear =
        activeYear === 'All Years' || getArchiveBucket(item.year) === activeYear;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.clientOrContext.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.year.toLowerCase().includes(q);

      return matchesDiscipline && matchesYear && matchesQuery;
    });
  }, [sourceList, activeDiscipline, activeYear, searchQuery]);

  const groupedArchive = useMemo(() => {
    const order: Exclude<ArchiveYearFilter, 'All Years'>[] = ['2023–2024', '2020–2022', 'Ongoing'];
    return order
      .map((bucket) => ({
        bucket,
        meta: ARCHIVE_YEAR_META[bucket],
        items: filteredArchive.filter((item) => getArchiveBucket(item.year) === bucket),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredArchive]);

  return (
    <div className="min-h-screen bg-white text-[#0F1126] font-sans antialiased">
      {/* Minimal Sticky Chrome matching /portfolio/2026 */}
      <header className="sticky top-0 z-40 border-b border-[#0F1126]/10 bg-white/95 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-14 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em]">
          <Link href="/" className="flex items-center gap-2.5 text-[#0F1126] shrink-0">
            <AgnaaLogoMark className="w-6 h-[18px]" />
            <span className="font-semibold">AGNAA</span>
            <span className="hidden sm:inline text-[#8A8E9E]">
              — Studio Archive
            </span>
          </Link>

          <nav className="flex items-center gap-4 sm:gap-6 shrink-0">
            <Link
              href="/portfolio/2026"
              className="text-[#1C1C72] font-semibold hover:underline underline-offset-4"
            >
              2026 Portfolio
            </Link>
            <a
              href={PORTFOLIO_2026_PDF_URL}
              download="AGNAA_2026_Selected_Works_Portfolio.pdf"
              className="hidden md:inline-flex items-center gap-1.5 text-[#5C6070] hover:text-[#0F1126] transition-colors"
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

      {/* Quiet Editorial Hero */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-14 sm:pt-20 pb-14 border-b border-[#0F1126]/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8A8E9E]">
              Archive &middot; 2020–2024 &amp; Ongoing Systems
            </div>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.035em] leading-[1.03] text-[#0F1126]">
              Studio Archive
            </h1>
            <p className="text-sm sm:text-base leading-[1.7] text-[#5C6070] max-w-xl">
              Prior commissions across architecture, urbanism, interiors, film, and studio software, directed by Ar. M. Sridhar Chauhan (SPA Delhi, COA Reg. CA/2023/161405). Active 2026 works live separately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/portfolio/2026"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F1126] hover:bg-[#1C1C72] text-white text-xs font-semibold transition-colors"
            >
              <span>2026 Selected Works ({PORTFOLIO_2026_PROJECTS.length})</span>
              <ArrowUpRight size={14} />
            </Link>
            <a
              href={PORTFOLIO_2026_PDF_URL}
              download="AGNAA_2026_Selected_Works_Portfolio.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F1126]/15 hover:border-[#1C1C72] text-xs font-semibold text-[#0F1126] transition-colors"
            >
              <Download size={13} className="text-[#1C1C72]" />
              <span>2026 PDF ({PORTFOLIO_2026_PDF_SIZE})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filter Controls — Hairline Editorial Bar */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter archive by year">
            {ARCHIVE_YEAR_TABS.map((yr) => {
              const active = activeYear === yr;
              return (
                <button
                  key={yr}
                  onClick={() => setActiveYear(yr)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F1126] text-white border-[#0F1126]'
                      : 'bg-white text-[#5C6070] border-[#0F1126]/15 hover:border-[#0F1126]/40 hover:text-[#0F1126]'
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>

          <label className="relative block w-full md:w-72">
            <span className="sr-only">Search archive</span>
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8E9E]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, place, or year"
              className="w-full h-9 pl-9 pr-3 rounded-full border border-[#0F1126]/15 bg-[#F6F5F1]/60 text-xs text-[#0F1126] placeholder:text-[#8A8E9E] outline-none focus:border-[#1C1C72] focus:bg-white transition-colors"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#0F1126]/8 pt-4 text-xs">
          {CATEGORIES.map((cat) => {
            const active = activeDiscipline === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveDiscipline(cat)}
                className={`transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1C1C72] font-semibold underline underline-offset-[6px]'
                    : 'text-[#8A8E9E] hover:text-[#0F1126]'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8E9E]">
            {filteredArchive.length} {showAll ? 'total' : 'selected'}
          </span>
        </div>
      </section>

      {/* Year-Separated Minimalist Index Rows */}
      <main className="max-w-[1360px] mx-auto px-5 sm:px-10 pb-20 space-y-16">
        {groupedArchive.map((group) => (
          <section key={group.bucket} className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2">
              <div className="flex items-baseline gap-4">
                <h2 className="text-2xl sm:text-3xl font-semibold font-mono tracking-[-0.03em] text-[#0F1126]">
                  {group.meta.label}
                </h2>
                <span className="text-xs text-[#5C6070]">{group.meta.subtitle}</span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8A8E9E]">
                {group.items.length} {group.items.length === 1 ? 'entry' : 'entries'}
              </span>
            </div>

            <ul className="border-t border-[#0F1126]/20 divide-y divide-[#0F1126]/10">
              {group.items.map((item: StudioProject) => {
                const isSoftware = item.discipline === 'Software & Systems';
                return (
                  <li key={item.id}>
                    <Link
                      href={`/design-studio/${item.id}`}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[56px_minmax(0,1.6fr)_150px_190px_96px_24px] gap-x-5 gap-y-1 py-4 items-center hover:bg-[#F6F5F1]/70 transition-colors -mx-3 px-3 rounded-lg"
                    >
                      <div className="hidden md:block w-14 h-10 overflow-hidden bg-[#F6F5F1] border border-[#0F1126]/8 shrink-0">
                        {!isSoftware && item.image ? (
                          <img
                            src={item.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[9px] font-mono uppercase tracking-widest text-[#8A8E9E]">
                            SYS
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="text-sm sm:text-[15px] font-semibold text-[#0F1126] group-hover:text-[#1C1C72] transition-colors truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#8A8E9E] truncate mt-0.5">
                          {item.scope}
                        </div>
                      </div>

                      <span className="hidden md:block text-xs text-[#5C6070] truncate">
                        {item.discipline}
                      </span>

                      <span className="hidden md:block text-xs text-[#5C6070] truncate">
                        {item.location}
                      </span>

                      <span className="text-[11px] font-mono text-[#8A8E9E] md:text-right whitespace-nowrap">
                        {item.year}
                      </span>

                      <ArrowUpRight
                        size={14}
                        className="hidden md:block text-[#8A8E9E] group-hover:text-[#1C1C72] transition-colors justify-self-end"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <div className="border-t border-[#0F1126]/10 pt-6 flex items-center justify-between text-xs">
          <span className="text-[#8A8E9E]">
            {showAll
              ? 'Showing full studio ledger (2020–2024 & ongoing).'
              : `Showing ${BENTO_SHOWCASES.length} selected commissions.`}
          </span>
          <button
            onClick={() => setShowAll((v) => !v)}
            className="font-mono uppercase tracking-[0.14em] text-[11px] text-[#1C1C72] hover:underline underline-offset-4 cursor-pointer"
          >
            {showAll ? 'Show selected only' : 'Show full archive'}
          </button>
        </div>

        {groupedArchive.length === 0 && (
          <div className="border-t border-[#0F1126]/12 pt-12 text-center space-y-3">
            <p className="text-sm text-[#5C6070]">No archive entries match these filters.</p>
            <button
              onClick={() => {
                setActiveYear('All Years');
                setActiveDiscipline('All Disciplines');
                setSearchQuery('');
              }}
              className="text-xs font-mono uppercase tracking-[0.14em] text-[#1C1C72] underline underline-offset-4 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </main>

      {/* Open Studio Tools — Quiet Warm Paper Band */}
      <section className="bg-[#F6F5F1] border-t border-[#0F1126]/8">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 space-y-12">
          <div className="space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8E9E]">
              Open Tools &amp; Drawing Standards
            </div>
            <ul className="border-t border-[#0F1126]/15 divide-y divide-[#0F1126]/10">
              {OPEN_STUDIO_TOOLS.map((tool) => (
                <li
                  key={tool.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[240px_minmax(0,1fr)_120px] gap-x-6 gap-y-1 py-4 items-baseline text-sm"
                >
                  <span className="font-semibold text-[#0F1126]">{tool.name}</span>
                  <span className="hidden md:block text-xs text-[#5C6070]">{tool.tagline}</span>
                  <a
                    href={tool.downloadUrl}
                    target={tool.downloadUrl.startsWith('http') ? '_blank' : undefined}
                    rel={tool.downloadUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#1C1C72] hover:underline underline-offset-4 text-right whitespace-nowrap"
                  >
                    Download ({tool.fileSize})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <footer className="border-t border-[#0F1126]/15 pt-10 flex flex-col md:flex-row justify-between gap-6 md:items-end text-xs text-[#5C6070]">
            <div className="space-y-1">
              <div className="font-semibold text-[#0F1126]">Ar. M. Sridhar Chauhan</div>
              <div>Principal Architect &middot; SPA Delhi &middot; COA Reg. CA/2023/161405</div>
              <div className="text-[#8A8E9E]">&copy; 2026 AGNAA Design Studio</div>
            </div>
            <div className="md:text-right space-y-1">
              <div>469 TNGOs Colony, Financial District, Gachibowli, Hyderabad 500032</div>
              <div>
                <a href="mailto:sridhar.ar@agnaa.in" className="hover:text-[#0F1126]">
                  sridhar.ar@agnaa.in
                </a>
                {' '}&middot;{' '}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#0F1126]">
                  +91 88262 14348
                </a>
              </div>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
