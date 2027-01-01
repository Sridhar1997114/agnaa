'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { AGNAA_EMAIL, AGNAA_PHONE_DISPLAY, AGNAA_PHONE_TEL, AGNAA_WHATSAPP_URL } from '@/lib/schema';

type PillarKey = 'payments' | 'billing' | 'quality';

const PILLARS: Record<
  PillarKey,
  {
    eyebrow: string;
    title: string;
    summary: string;
    points: Array<{ head: string; body: string }>;
    visualTitle: string;
    visualCaption: string;
    visualSrc: string;
  }
> = {
  payments: {
    eyebrow: 'How payments work',
    title: 'Pay stage by stage — only after work is completed.',
    summary:
      'Instead of handing over large lump sums upfront, your project budget is split into clear construction stages agreed before work starts. You inspect the completed stage (with photos and drawings), approve it, and only then pay for the next stage.',
    points: [
      {
        head: 'No blind advances',
        body: 'Each payment maps to physical progress on your plot — foundation, slabs, walls, plaster, flooring, and handover.',
      },
      {
        head: 'Check before you pay',
        body: 'Site photos, structural checks, and progress notes are shared at every milestone before the next stage begins.',
      },
      {
        head: 'Clear written schedule',
        body: 'Every rupee and percentage is agreed in writing before excavation starts, so there are no surprise mid-project demands.',
      },
    ],
    visualTitle: 'Built stage by stage on site',
    visualCaption: 'Live footing, column starter, and masonry progress documented across every phase.',
    visualSrc: '/projects/2026/p03-hilltown-site-wide.webp',
  },
  billing: {
    eyebrow: 'How materials are bought',
    title: 'Direct supplier bills. Zero hidden markup.',
    summary:
      'In traditional contracting, homeowners rarely see what cement, steel, tiles, or fixtures actually cost. On our projects, major materials are ordered directly from verified brands and dealers, and original bills are shared with you — so you see exact quantities, grades, and GST.',
    points: [
      {
        head: 'Original brand invoices',
        body: 'Direct dealer and manufacturer invoices for steel (Fe 500D), cement (OPC 53 / PPC), RMC, blocks, and finishes.',
      },
      {
        head: 'Transparent design & management fee',
        body: 'You pay a clearly stated fee for architecture, engineering, and site supervision — separate from material and labour costs.',
      },
      {
        head: 'Verify every delivery',
        body: 'Weighbridge slips, batch plant dockets, and material photos are recorded as items arrive at your site.',
      },
    ],
    visualTitle: 'Materials matched to drawings',
    visualCaption: 'Terracotta jali, masonry arches, and structural finishes ordered directly to specification.',
    visualSrc: '/projects/2026/p01-healthcare-site.webp',
  },
  quality: {
    eyebrow: 'Quality & post-handover care',
    title: 'Supervised by the architect who drew it.',
    summary:
      'When design and construction work under one team, details do not get lost between drawings and masons. Every stage follows NBC 2026 and IS 456 engineering checks, with written snag lists before handover and support after you move in.',
    points: [
      {
        head: 'Registered architect supervision',
        body: 'Direct involvement by Ar. M. Sridhar Chauhan (SPA New Delhi · COA Reg. CA/2023/161405) from layout marking to final finishes.',
      },
      {
        head: 'Independent strength & leak tests',
        body: 'Concrete cube tests for slabs/columns and ponding checks for terrace and bathroom waterproofing before tiling.',
      },
      {
        head: 'Written handover & snag closure',
        body: 'Final walkthrough checklist covering doors, plumbing, electricals, finishes, and as-built drawings for easy future upkeep.',
      },
    ],
    visualTitle: 'Detail held from sketch to finish',
    visualCaption: 'Consistent geometry, waterproofing, and ventilation checked on site at every step.',
    visualSrc: '/projects/manila/balinese-luxury-resort-villa-exterior.webp',
  },
};

const STAGES = [
  { name: 'Stage 01 · Site Setup, Excavation & Plinth', pct: 15, note: 'Soil check, marking, footings, and plinth beam' },
  { name: 'Stage 02 · RCC Columns, Beams & Slabs', pct: 25, note: 'Reinforcement checks, concrete pouring, and curing' },
  { name: 'Stage 03 · Brick / AAC Walls, Plumbing & Electrical Conduits', pct: 20, note: 'Masonry, concealed pipes, wiring, and window frames' },
  { name: 'Stage 04 · Plastering, Waterproofing & Glazing', pct: 15, note: 'Internal/external plaster, ponding tests, and windows' },
  { name: 'Stage 05 · Flooring, Painting & Doors', pct: 15, note: 'Stone/tile laying, putty, primer, and carpentry' },
  { name: 'Stage 06 · Fixtures, Snag Check & Handover', pct: 10, note: 'Final testing, cleaning, as-built drawings, and keys' },
] as const;

const fmtINR = (amount: number) => {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
};

export default function ConstructionsPage() {
  const [activeTab, setActiveTab] = useState<PillarKey>('payments');
  const [plotYards, setPlotYards] = useState<number>(300);
  const [floors, setFloors] = useState<number>(2);
  const [finishTier, setFinishTier] = useState<'economic' | 'standard' | 'premium'>('standard');

  const ratePerSqft = finishTier === 'economic' ? 1700 : finishTier === 'standard' ? 2150 : 2400;
  // Indicative buildable area per floor at ~60% ground coverage for planning visualization
  const builtUpSqft = Math.round(plotYards * 9 * 0.6 * floors);
  const estimatedBuild = builtUpSqft * ratePerSqft;
  const active = PILLARS[activeTab];

  return (
    <div className="bg-white min-h-screen text-[#0B0C10] font-sans antialiased">
      {/* Hero */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24 border-b border-black/[0.06]">
        <div className="max-w-[820px] space-y-6">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
            Hyderabad &amp; Telangana · Complete Design &amp; Build
          </p>
          <h1 className="text-[clamp(40px,5.6vw,72px)] font-semibold tracking-[-0.04em] leading-[0.98] text-[#0B0C10]">
            Designed carefully.
            <br />
            Built transparently.
          </h1>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#55575E] max-w-[60ch]">
            From plot feasibility and municipal approvals to finished interiors and keys — one architecture-led team in Hyderabad. You pay stage by stage after inspecting progress, and see original bills for every major material.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[13.5px] font-medium transition-colors"
            >
              <span>Discuss Your Plot</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/estimate"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-black/[0.12] hover:border-black/[0.3] text-[#0B0C10] text-[13.5px] font-medium transition-colors"
            >
              <span>Open Detailed Cost Estimator</span>
            </Link>
            <Link
              href="/calc"
              className="inline-flex items-center gap-1 px-2 text-[13.5px] font-medium text-[#1C1C72] hover:underline underline-offset-4"
            >
              <span>12 Free Calculators</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Plain-English Pillars */}
      <section className="bg-[#F5F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
                How we work
              </p>
              <h2 className="text-[clamp(28px,3.6vw,44px)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#0B0C10]">
                Clear rules before digging begins.
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-black/[0.05] text-[12.5px] font-medium"
              role="tablist"
              aria-label="Construction principles"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'payments'}
                onClick={() => setActiveTab('payments')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full transition-colors ${
                  activeTab === 'payments'
                    ? 'bg-white text-[#0B0C10] shadow-sm'
                    : 'text-[#6E6E73] hover:text-[#0B0C10]'
                }`}
              >
                <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Stage-by-Stage Payments
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'billing'}
                onClick={() => setActiveTab('billing')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full transition-colors ${
                  activeTab === 'billing'
                    ? 'bg-white text-[#0B0C10] shadow-sm'
                    : 'text-[#6E6E73] hover:text-[#0B0C10]'
                }`}
              >
                <Receipt className="w-3.5 h-3.5" aria-hidden="true" />
                Direct Material Billing
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'quality'}
                onClick={() => setActiveTab('quality')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full transition-colors ${
                  activeTab === 'quality'
                    ? 'bg-white text-[#0B0C10] shadow-sm'
                    : 'text-[#6E6E73] hover:text-[#0B0C10]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Quality &amp; Handover
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white border border-black/[0.06] p-6 sm:p-10">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#1C1C72]">
                  {active.eyebrow}
                </p>
                <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#0B0C10]">
                  {active.title}
                </h3>
                <p className="text-[15px] leading-[1.68] text-[#55575E]">{active.summary}</p>
              </div>
              <ul className="space-y-4 pt-2">
                {active.points.map((pt) => (
                  <li key={pt.head} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1C1C72] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="text-[14px] leading-[1.6] text-[#55575E]">
                      <strong className="font-semibold text-[#0B0C10]">{pt.head}:</strong>{' '}
                      {pt.body}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
                <img
                  src={active.visualSrc}
                  alt={active.visualTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12px] text-[#6E6E73] px-0.5">
                <span className="font-medium text-[#0B0C10]">{active.visualTitle}</span>
                <span>{active.visualCaption}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Stage-by-Stage Budget Planner */}
      <section className="bg-white border-b border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="max-w-[680px] space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
              Quick planning guide
            </p>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#0B0C10]">
              Estimate budget &amp; payment stages.
            </h2>
            <p className="text-[14.5px] leading-[1.6] text-[#6E6E73]">
              Indicative Hyderabad figures for planning only. Exact area, fees, applicable GST, and structural specifications are finalized after reviewing your plot and drawings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Controls */}
            <div className="lg:col-span-5 rounded-3xl bg-[#F5F5F7] border border-black/[0.06] p-7 space-y-7">
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="plot-size" className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
                    Plot size
                  </label>
                  <span className="text-[13px] font-medium text-[#1C1C72] tabular-nums">
                    {(plotYards * 9).toLocaleString('en-IN')} sq ft
                  </span>
                </div>
                <div className="text-[28px] font-semibold tracking-[-0.03em] text-[#0B0C10] tabular-nums">
                  {plotYards} sq yds
                </div>
                <input
                  id="plot-size"
                  type="range"
                  min={150}
                  max={1200}
                  step={25}
                  value={plotYards}
                  onChange={(e) => setPlotYards(Number(e.target.value))}
                  className="w-full accent-[#1C1C72] cursor-pointer"
                />
              </div>

              <div className="space-y-2.5">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
                  Floors (indicative)
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFloors(f)}
                      className={`py-2.5 rounded-full text-[13px] font-medium border transition-colors ${
                        floors === f
                          ? 'bg-[#0B0C10] text-white border-[#0B0C10]'
                          : 'bg-white text-[#0B0C10] border-black/[0.1] hover:border-black/[0.25]'
                      }`}
                    >
                      G+{f - 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
                  Finish level
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: 'economic', label: 'Economic', rate: '₹1,700/sft' },
                      { key: 'standard', label: 'Standard', rate: '₹2,150/sft' },
                      { key: 'premium', label: 'Premium', rate: '₹2,400/sft' },
                    ] as const
                  ).map((tier) => (
                    <button
                      key={tier.key}
                      type="button"
                      onClick={() => setFinishTier(tier.key)}
                      className={`p-3 rounded-2xl border text-left transition-colors ${
                        finishTier === tier.key
                          ? 'bg-[#0B0C10] text-white border-[#0B0C10]'
                          : 'bg-white text-[#0B0C10] border-black/[0.1] hover:border-black/[0.25]'
                      }`}
                    >
                      <span className="block text-[12.5px] font-semibold">{tier.label}</span>
                      <span
                        className={`block text-[11px] font-mono tabular-nums ${
                          finishTier === tier.key ? 'text-white/75' : 'text-[#6E6E73]'
                        }`}
                      >
                        {tier.rate}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-black/[0.06] p-5 space-y-2 text-[13.5px]">
                <div className="flex justify-between text-[#6E6E73]">
                  <span>Estimated built-up area</span>
                  <span className="font-semibold text-[#0B0C10] tabular-nums">
                    ~{builtUpSqft.toLocaleString('en-IN')} sq ft
                  </span>
                </div>
                <div className="flex justify-between text-[#6E6E73]">
                  <span>Estimated rate</span>
                  <span className="font-semibold text-[#0B0C10] tabular-nums">
                    ₹{ratePerSqft.toLocaleString('en-IN')} / sq ft
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-t border-black/[0.08] pt-3">
                  <span className="text-[#0B0C10] font-medium">Indicative build budget</span>
                  <span className="text-[22px] font-semibold tracking-[-0.02em] text-[#1C1C72] tabular-nums">
                    {fmtINR(estimatedBuild)}
                  </span>
                </div>
              </div>
            </div>

            {/* Stage Breakdown */}
            <div className="lg:col-span-7 rounded-3xl bg-[#0B0C10] text-white p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-1">
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/60">
                  Typical 6-stage payment schedule
                </p>
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em]">
                  Released only as each stage is completed on site.
                </h3>
              </div>

              <ul className="divide-y divide-white/10">
                {STAGES.map((stage) => (
                  <li key={stage.name} className="py-3.5 flex items-start justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="text-[14px] font-medium text-white">{stage.name}</p>
                      <p className="text-[12px] text-white/55">{stage.note}</p>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <p className="text-[14px] font-semibold text-white">
                        {fmtINR((estimatedBuild * stage.pct) / 100)}
                      </p>
                      <p className="text-[11px] font-mono text-white/50">{stage.pct}%</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                <p className="text-[12px] text-white/55 max-w-[38ch]">
                  Exact design fee, contractor schedule, and applicable GST are agreed before construction begins.
                </p>
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0B0C10] hover:bg-[#F5F5F7] text-[13px] font-medium transition-colors"
                >
                  <span>Request a Plot Review</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#F5F5F7]">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center space-y-6">
          <h2 className="text-[clamp(28px,4vw,48px)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#0B0C10]">
            Planning a home, hospital, or building in Hyderabad?
          </h2>
          <p className="text-[15px] text-[#6E6E73] max-w-[52ch] mx-auto">
            Share your plot size and timeline directly with Ar. M. Sridhar Chauhan (SPA New Delhi · CA/2023/161405).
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
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-white border border-black/[0.12] hover:border-black/[0.3] text-[#0B0C10] text-[14px] font-medium transition-colors"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={AGNAA_PHONE_TEL}
              className="inline-flex items-center px-5 py-3 rounded-full text-[#1C1C72] text-[14px] font-medium hover:underline underline-offset-4"
            >
              {AGNAA_PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${AGNAA_EMAIL}`}
              className="inline-flex items-center px-5 py-3 rounded-full text-[#6E6E73] text-[14px] hover:text-[#0B0C10]"
            >
              {AGNAA_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
