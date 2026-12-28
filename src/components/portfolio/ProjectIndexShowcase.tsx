'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';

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
  signature?: boolean;
  cropTop?: boolean;
}

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C72]';

type FilterTab = 'Signature' | 'All' | '2026' | 'Archive';

export function ProjectIndexShowcase({ items }: { items: ShowcaseItem[] }) {
  const hasSignature = useMemo(() => items.some((i) => i.signature), [items]);
  const [view, setView] = useState<'gallery' | 'index'>('gallery');
  const [bucket, setBucket] = useState<FilterTab>(hasSignature ? 'Signature' : 'All');
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  const visible = useMemo(() => {
    if (bucket === 'Signature') return items.filter((i) => i.signature);
    if (bucket === 'All') return items;
    return items.filter((i) => i.bucket === bucket);
  }, [bucket, items]);

  const active = useMemo(
    () => visible.find((i) => i.id === activeId) ?? visible[0] ?? items[0],
    [activeId, visible, items]
  );

  const groups = useMemo(() => {
    if (bucket === 'Signature') {
      return [{ key: 'Signature', label: 'Signature & Legacy Commissions', rows: visible }];
    }
    const g2026 = visible.filter((i) => i.bucket === '2026');
    const gArch = visible.filter((i) => i.bucket === 'Archive');
    return [
      { key: '2026', label: '2026 — Latest Works', rows: g2026 },
      { key: 'Archive', label: '2020–2024 — Selected Archive', rows: gArch },
    ].filter((g) => g.rows.length > 0);
  }, [bucket, visible]);

  const tabs: FilterTab[] = hasSignature
    ? ['Signature', '2026', 'Archive', 'All']
    : ['All', '2026', 'Archive'];

  return (
    <div className="space-y-10">
      {/* Controls bar: Filter tabs + segmented Gallery/Index toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/[0.08] pb-5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by period"
        >
          {tabs.map((tab) => {
            const isSelected = bucket === tab;
            const count =
              tab === 'Signature'
                ? items.filter((i) => i.signature).length
                : tab === 'All'
                  ? items.length
                  : items.filter((i) => i.bucket === tab).length;
            const label = tab === 'Archive' ? '2020–2024' : tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setBucket(tab)}
                aria-pressed={isSelected}
                className={`px-3.5 py-1.5 rounded-full text-[12px] transition-colors cursor-pointer whitespace-nowrap ${focusRing} ${
                  isSelected
                    ? 'bg-[#0B0C10] text-white font-medium'
                    : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#0B0C10] hover:bg-[#E8E8ED]'
                }`}
              >
                {label}{' '}
                <span className={`tabular-nums ${isSelected ? 'text-white/75' : 'text-[#6E6E73]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Segmented Apple-style view toggle */}
        <div
          className="inline-flex self-start sm:self-auto items-center p-1 rounded-full bg-[#F5F5F7] border border-black/[0.06]"
          role="group"
          aria-label="Switch projects view mode"
        >
          <button
            type="button"
            onClick={() => setView('gallery')}
            aria-pressed={view === 'gallery'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all cursor-pointer ${focusRing} ${
              view === 'gallery'
                ? 'bg-white text-[#0B0C10] shadow-[0_1px_4px_rgba(11,12,16,0.1)]'
                : 'text-[#6E6E73] hover:text-[#0B0C10]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Gallery</span>
          </button>
          <button
            type="button"
            onClick={() => setView('index')}
            aria-pressed={view === 'index'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all cursor-pointer ${focusRing} ${
              view === 'index'
                ? 'bg-white text-[#0B0C10] shadow-[0_1px_4px_rgba(11,12,16,0.1)]'
                : 'text-[#6E6E73] hover:text-[#0B0C10]'
            }`}
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Index</span>
          </button>
        </div>
      </div>

      {/* GALLERY VIEW (default) — spacious 2-column Apple plates */}
      {view === 'gallery' ? (
        <div className="space-y-16">
          {groups.map((group) => (
            <div key={group.key} className="space-y-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
                {group.label}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                {group.rows.map((row) => (
                  <Link
                    key={row.id}
                    href={row.href}
                    className={`group block space-y-3.5 ${focusRing}`}
                  >
                    <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
                      <img
                        src={row.image}
                        alt={row.title}
                        decoding="async"
                        loading="lazy"
                        className={`w-full h-full object-cover ${
                          row.cropTop ? 'object-top' : 'object-center'
                        } transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:transform-none`}
                      />
                    </div>

                    <div className="flex items-baseline justify-between gap-4 px-0.5">
                      <div className="min-w-0">
                        <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#0B0C10] truncate group-hover:text-[#1C1C72] transition-colors">
                          {row.title}
                        </h3>
                        <p className="text-[13px] text-[#6E6E73] mt-0.5 truncate">
                          {row.typology} · {row.location}
                        </p>
                      </div>
                      <span className="text-[11.5px] font-mono text-[#6E6E73] shrink-0 whitespace-nowrap">
                        {row.year}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* INDEX VIEW — typographic hairline list + desktop sticky preview */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-12">
            {groups.map((group) => (
              <div key={group.key} className="space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
                  {group.label}
                </div>

                <ul className="border-t border-black/[0.14] divide-y divide-black/[0.08]">
                  {group.rows.map((row) => {
                    const isActive = active?.id === row.id;
                    return (
                      <li key={row.id}>
                        <Link
                          href={row.href}
                          onMouseEnter={() => setActiveId(row.id)}
                          onFocus={() => setActiveId(row.id)}
                          className={`group grid grid-cols-[44px_minmax(0,1fr)_auto] sm:grid-cols-[28px_minmax(0,1.4fr)_150px_148px_18px] gap-x-4 gap-y-1 py-4 items-center transition-colors motion-reduce:transition-none ${focusRing} ${
                            isActive ? 'text-[#1C1C72]' : 'text-[#0B0C10]'
                          }`}
                        >
                          <span className="sm:hidden block w-11 h-9 overflow-hidden rounded-md bg-[#F5F5F7] border border-black/[0.06] shrink-0">
                            <img
                              src={row.image}
                              alt=""
                              decoding="async"
                              className={`w-full h-full object-cover ${row.cropTop ? 'object-top' : 'object-center'}`}
                            />
                          </span>

                          <span className="hidden sm:block text-[11px] font-mono tabular-nums text-[#6E6E73]">
                            {row.order ?? '—'}
                          </span>

                          <span className="min-w-0">
                            <span className="block text-[15px] font-medium tracking-[-0.01em] truncate group-hover:underline underline-offset-4">
                              {row.title}
                            </span>
                            <span className="block sm:hidden text-xs text-[#6E6E73] truncate">
                              {row.typology} · {row.location}
                            </span>
                          </span>

                          <span className="hidden sm:block text-[12.5px] text-[#6E6E73] truncate">
                            {row.typology}
                          </span>

                          <span className="text-[11px] font-mono text-[#6E6E73] text-right whitespace-nowrap">
                            {row.year}
                          </span>

                          <ArrowUpRight
                            size={14}
                            className="hidden sm:block text-[#6E6E73] group-hover:text-[#1C1C72] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none justify-self-end"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <aside className="hidden lg:block lg:col-span-5 sticky top-20">
            {active && (
              <Link href={active.href} className={`block group space-y-4 ${focusRing}`}>
                <div
                  className={`w-full overflow-hidden rounded-2xl bg-[#F5F5F7] border border-black/[0.06] ${
                    active.aspect === 'square' ? 'aspect-square' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    key={active.id}
                    src={active.image}
                    alt={active.title}
                    decoding="async"
                    className={`w-full h-full object-cover ${
                      active.cropTop ? 'object-top' : 'object-center'
                    } transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:transform-none`}
                  />
                </div>

                <div className="flex items-baseline justify-between gap-4 border-t border-black/[0.08] pt-3.5">
                  <div className="min-w-0">
                    <div className="text-[15px] font-semibold text-[#0B0C10] truncate">
                      {active.title}
                    </div>
                    <div className="text-[12.5px] text-[#6E6E73] mt-0.5 truncate">
                      {active.typology} · {active.location}
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-[#6E6E73] shrink-0 whitespace-nowrap">
                    {active.year}
                  </span>
                </div>
              </Link>
            )}
          </aside>
        </div>
      )}

      {/* Archive links */}
      <div className="pt-2 flex flex-wrap items-center gap-6 text-[13px] font-medium">
        <Link
          href="/portfolio/2026"
          className={`text-[#1C1C72] hover:underline underline-offset-4 inline-flex items-center gap-1 ${focusRing}`}
        >
          <span>Open 2026 Selected Works</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
        <Link
          href="/design-studio"
          className={`text-[#6E6E73] hover:text-[#0B0C10] hover:underline underline-offset-4 inline-flex items-center gap-1 ${focusRing}`}
        >
          <span>Explore Full Archive</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
