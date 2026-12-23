'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export interface ShowcaseItem {
  id: string;
  href: string;
  order?: string;
  title: string;
  typology: string;
  location: string;
  year: string;
  bucket: '2026' | 'Archive';
  image: string;
  aspect: 'square' | 'landscape';
}

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C72]';

export function ProjectIndexShowcase({ items }: { items: ShowcaseItem[] }) {
  const [bucket, setBucket] = useState<'All' | '2026' | 'Archive'>('All');
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  const visible = useMemo(
    () => (bucket === 'All' ? items : items.filter((i) => i.bucket === bucket)),
    [bucket, items]
  );

  const active = useMemo(
    () => visible.find((i) => i.id === activeId) ?? visible[0] ?? items[0],
    [activeId, visible, items]
  );

  const groups = useMemo(() => {
    const g2026 = visible.filter((i) => i.bucket === '2026');
    const gArch = visible.filter((i) => i.bucket === 'Archive');
    return [
      { key: '2026', label: '2026 — Latest Projects', rows: g2026 },
      { key: 'Archive', label: '2020–2024 — Selected Archive', rows: gArch },
    ].filter((g) => g.rows.length > 0);
  }, [visible]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Left: Typographic Hairline Index */}
      <div className="lg:col-span-7 space-y-8">
        <div
          className="flex flex-wrap items-center gap-5 border-b border-[#0F1126]/12 pb-4 text-xs font-mono uppercase tracking-[0.14em]"
          role="group"
          aria-label="Filter homepage projects"
        >
          {(['All', '2026', 'Archive'] as const).map((tab) => {
            const isSelected = bucket === tab;
            const count =
              tab === 'All'
                ? items.length
                : items.filter((i) => i.bucket === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setBucket(tab)}
                aria-pressed={isSelected}
                className={`pb-1 transition-colors cursor-pointer ${focusRing} ${
                  isSelected
                    ? 'text-[#0F1126] font-bold underline underline-offset-[10px] decoration-[#1C1C72] decoration-2'
                    : 'text-[#646878] hover:text-[#0F1126]'
                }`}
              >
                {tab === 'Archive' ? '2020–2024' : tab}{' '}
                <sup className="text-[10px] tabular-nums">{count}</sup>
              </button>
            );
          })}
        </div>

        <div className="space-y-12">
          {groups.map((group) => (
            <div key={group.key} className="space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#646878]">
                {group.label}
              </div>

              <ul className="border-t border-[#0F1126]/18 divide-y divide-[#0F1126]/10">
                {group.rows.map((row) => {
                  const isActive = active?.id === row.id;
                  return (
                    <li key={row.id}>
                      <Link
                        href={row.href}
                        onMouseEnter={() => setActiveId(row.id)}
                        onFocus={() => setActiveId(row.id)}
                        className={`group grid grid-cols-[44px_minmax(0,1fr)_auto] sm:grid-cols-[28px_minmax(0,1.4fr)_140px_96px_18px] gap-x-4 gap-y-1 py-4 items-center transition-colors motion-reduce:transition-none ${focusRing} ${
                          isActive ? 'text-[#1C1C72]' : 'text-[#0F1126]'
                        }`}
                      >
                        {/* Mobile thumbnail for immediate visual context */}
                        <span className="sm:hidden block w-11 h-9 overflow-hidden bg-[#F6F5F1] border border-[#0F1126]/8 shrink-0">
                          <img
                            src={row.image}
                            alt=""
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </span>

                        {/* Desktop order index */}
                        <span className="hidden sm:block text-[11px] font-mono tabular-nums text-[#646878]">
                          {row.order ?? '—'}
                        </span>

                        <span className="min-w-0">
                          <span className="block text-[15px] sm:text-base font-medium tracking-[-0.01em] truncate group-hover:underline underline-offset-4">
                            {row.title}
                          </span>
                          <span className="block sm:hidden text-xs text-[#646878] truncate">
                            {row.typology} &middot; {row.location}
                          </span>
                        </span>

                        <span className="hidden sm:block text-xs text-[#5C6070] truncate">
                          {row.typology}
                        </span>

                        <span className="text-[11px] font-mono text-[#646878] text-right whitespace-nowrap">
                          {row.year}
                        </span>

                        <ArrowUpRight
                          size={14}
                          className="hidden sm:block text-[#646878] group-hover:text-[#1C1C72] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none justify-self-end"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-[0.14em]">
          <Link
            href="/portfolio/2026"
            className={`text-[#1C1C72] font-bold hover:underline underline-offset-4 inline-flex items-center gap-1 ${focusRing}`}
          >
            <span>Open 2026 Selected Works</span>
            <ArrowUpRight size={13} />
          </Link>
          <Link
            href="/design-studio"
            className={`text-[#5C6070] hover:text-[#0F1126] hover:underline underline-offset-4 inline-flex items-center gap-1 ${focusRing}`}
          >
            <span>Browse All 56 Projects</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* Right: Calm Sticky Architectural Plate Viewer (Desktop) */}
      <aside className="hidden lg:block lg:col-span-5 sticky top-24">
        {active && (
          <Link href={active.href} className={`block group space-y-4 ${focusRing}`}>
            <div
              className={`w-full overflow-hidden bg-[#F6F5F1] border border-[#0F1126]/8 ${
                active.aspect === 'square' ? 'aspect-square' : 'aspect-[4/3]'
              }`}
            >
              <img
                key={active.id}
                src={active.image}
                alt={active.title}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:transform-none"
              />
            </div>

            <div className="flex items-baseline justify-between gap-4 border-t border-[#0F1126]/12 pt-3">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#0F1126] truncate">
                  {active.title}
                </div>
                <div className="text-xs text-[#5C6070] mt-0.5 truncate">
                  {active.typology} &middot; {active.location}
                </div>
              </div>
              <span className="text-[11px] font-mono text-[#646878] shrink-0">
                {active.year}
              </span>
            </div>
          </Link>
        )}
      </aside>
    </div>
  );
}
