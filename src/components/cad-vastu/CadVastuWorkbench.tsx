"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Filter,
  Globe,
  Layers,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  CANONICAL_VASTU_RULES,
  CanonicalVastuRule,
  FORENSIC_BENCHMARKS,
  NUPUR_CASE_STUDY_SUMMARY,
  NUPUR_SCORECARD_ROWS,
  NUPUR_WALKTHROUGH_STEPS,
  VASTU_ENGINE_MANIFEST,
} from '@/data/cadVastuRules';

function formatParamLabel(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function formatParamValue(
  val: string | number | string[] | number[] | Record<string, number>
): string {
  if (Array.isArray(val)) return val.join(', ');
  if (typeof val === 'object' && val !== null) {
    return Object.entries(val)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' • ');
  }
  return String(val);
}

function getSeverityBadge(severity: CanonicalVastuRule['severity']): {
  label: string;
  classes: string;
} {
  switch (severity) {
    case 'FATAL_DEFECT':
      return {
        label: 'FATAL DEFECT',
        classes: 'bg-rose-50 text-rose-700 border-rose-200',
      };
    case 'CRITICAL_DEFECT':
      return {
        label: 'CRITICAL DEFECT',
        classes: 'bg-amber-50 text-amber-800 border-amber-200',
      };
    case 'AUSPICIOUS_A':
      return {
        label: 'AUSPICIOUS GRADE A',
        classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      };
    case 'DEFICIENT':
      return {
        label: 'DEFICIENT',
        classes: 'bg-orange-50 text-orange-700 border-orange-200',
      };
    default:
      return {
        label: 'CANONICAL STANDARD',
        classes: 'bg-[#F1F3F4] text-[#1C1C72] border-black/[0.08]',
      };
  }
}

export function CadVastuWorkbench() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('ALL');
  const [selectedTierFilter, setSelectedTierFilter] = useState<
    'ALL' | 'TIER_1' | 'TIER_2' | 'FATAL_CRITICAL' | 'AUSPICIOUS'
  >('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeWalkthroughIdx, setActiveWalkthroughIdx] = useState(0);
  const [activeBenchmarkId, setActiveBenchmarkId] = useState<string>('sears-roebuck');

  const whatsappAuditUrl = `https://wa.me/918826214348?text=${encodeURIComponent(
    'Hi Ar. Sridhar, I reviewed AGNAA CAD Vāstu AI (1,329 rules) and the Nupur Unit 110 prototype. I would like to commission a CAD Vāstu & NBC 2026 audit for my floor plan.'
  )}`;

  const categoryRuleCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const rule of CANONICAL_VASTU_RULES) {
      map[rule.categoryId] = (map[rule.categoryId] || 0) + 1;
    }
    return map;
  }, []);

  const selectedCategoryMeta = useMemo(() => {
    if (selectedCategoryId === 'ALL') return null;
    return (
      VASTU_ENGINE_MANIFEST.categories.find((c) => c.id === selectedCategoryId) ||
      null
    );
  }, [selectedCategoryId]);

  const filteredRules = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return CANONICAL_VASTU_RULES.filter((rule) => {
      if (selectedCategoryId !== 'ALL' && rule.categoryId !== selectedCategoryId) {
        return false;
      }
      if (selectedTierFilter === 'TIER_1' && rule.consensus_tier !== 1) {
        return false;
      }
      if (selectedTierFilter === 'TIER_2' && rule.consensus_tier !== 2) {
        return false;
      }
      if (
        selectedTierFilter === 'FATAL_CRITICAL' &&
        rule.severity !== 'FATAL_DEFECT' &&
        rule.severity !== 'CRITICAL_DEFECT'
      ) {
        return false;
      }
      if (
        selectedTierFilter === 'AUSPICIOUS' &&
        rule.severity !== 'AUSPICIOUS_A'
      ) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        rule.id,
        rule.name,
        rule.category,
        rule.zone,
        rule.treatise,
        rule.chapter_verse,
        rule.sanskrit_text,
        rule.translation,
        rule.bioclimatic_rationale,
        ...rule.physical_remedies,
        ...rule.virtual_remedies,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [selectedCategoryId, selectedTierFilter, searchQuery]);

  const currentStep = NUPUR_WALKTHROUGH_STEPS[activeWalkthroughIdx];
  const currentBenchmark =
    FORENSIC_BENCHMARKS.find((b) => b.id === activeBenchmarkId) ||
    FORENSIC_BENCHMARKS[0];

  return (
    <div className="bg-white min-h-screen text-[#1D1D1F] font-sans selection:bg-[#7B2DBF] selection:text-white pb-24">
      {/* ───────────────────────────────────────────────────────────── */}
      {/* A) HERO SECTION                                               */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="pt-32 sm:pt-36 pb-16 bg-white relative overflow-hidden border-b border-black/[0.06]">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[560px] pointer-events-none opacity-45 z-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(123, 45, 191, 0.14), rgba(28, 28, 114, 0.08), transparent 75%)',
          }}
        />

        <div className="max-w-[1140px] mx-auto px-4 sm:px-5 relative z-10 space-y-8 sm:space-y-10">
          <div className="text-center space-y-4 sm:space-y-5 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F9FA] border border-black/[0.08] text-xs font-mono font-bold tracking-[0.12em] text-[#1C1C72] uppercase shadow-xs">
              <Cpu size={14} className="text-[#7B2DBF]" />
              <span>
                AGNAA CAD VĀSTU AI • {VASTU_ENGINE_MANIFEST.manifest_version}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1C1C72] leading-[1.1]">
              Deterministic{' '}
              <span className="bg-gradient-to-r from-[#1C1C72] via-[#4F46E5] to-[#7B2DBF] bg-clip-text text-transparent">
                Sthapatya Veda &amp; NBCS 2026
              </span>{' '}
              CAD Compliance Engine.
            </h1>

            <p className="text-sm sm:text-base text-[#2C2C2E] max-w-3xl mx-auto leading-relaxed">
              Evaluating layer-tagged CAD floor plans across{' '}
              <strong className="text-[#1C1C72]">1,265 Vāstu geometry checks</strong>{' '}
              (249 rules across <strong className="text-[#1C1C72]">17 Sanskrit treatises</strong>) and{' '}
              <strong className="text-[#1C1C72]">64 BIS NBCS 2026 statutory checks</strong>{' '}
              ({VASTU_ENGINE_MANIFEST.total_checks.toLocaleString()} unified checks) with
              verbatim Devanagari verses and 0%-demolition interior cures.
            </p>

            {/* Telemetry Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-3 text-left">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.08]">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#7B2DBF] block">
                  Classical Sthapatya Veda
                </span>
                <div className="text-xl sm:text-2xl font-bold text-[#1C1C72] mt-1">
                  1,265
                </div>
                <span className="text-xs text-[#2C2C2E] font-medium">
                  Checks Across 16 Domains
                </span>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.08]">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] block">
                  Statutory Priority 1
                </span>
                <div className="text-xl sm:text-2xl font-bold text-[#1C1C72] mt-1">
                  64
                </div>
                <span className="text-xs text-[#2C2C2E] font-medium">
                  BIS NBCS 2026 (SP 7, IS 456)
                </span>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.08]">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#7B2DBF] block">
                  Textual Consensus
                </span>
                <div className="text-xl sm:text-2xl font-bold text-[#1C1C72] mt-1">
                  17
                </div>
                <span className="text-xs text-[#2C2C2E] font-medium">
                  Treatises • 263 Rule Groups
                </span>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.08]">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 block">
                  Geometry Core
                </span>
                <div className="text-xl sm:text-2xl font-bold text-[#1C1C72] mt-1">
                  &lt; 35ms
                </div>
                <span className="text-xs text-[#2C2C2E] font-medium">
                  Shapely DXF Polygon Pass
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="#rule-inspector"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#1C1C72] to-[#7B2DBF] text-white text-xs sm:text-sm font-bold shadow-sm hover:opacity-95 transition-all inline-flex items-center gap-2"
              >
                <BookOpen size={16} />
                <span>Inspect Sanskrit Shlokas &amp; Rules</span>
              </a>
              <a
                href="#nupur-case-study"
                className="px-6 py-3 rounded-full bg-[#F8F9FA] border border-black/[0.08] text-[#1C1C72] text-xs sm:text-sm font-bold hover:bg-[#F1F3F4] transition-all inline-flex items-center gap-2"
              >
                <Compass size={16} className="text-[#7B2DBF]" />
                <span>Nupur Unit 110 Prototype (94.8%)</span>
              </a>
            </div>
          </div>

          {/* Framed 16:9 Studio Hero Image — Zero Cropping */}
          <div className="rounded-[28px] border border-black/[0.08] bg-[#F4F5F8] p-2 sm:p-3 shadow-[0_24px_60px_rgba(28,28,114,0.08)]">
            <div className="relative w-full aspect-[16/9] rounded-[20px] overflow-hidden bg-[#ECEEF2]">
              <Image
                src="/projects/cad-vastu/cad-vastu-studio-light.jpg"
                alt="AGNAA CAD Vastu AI Studio Interface displaying floor plan geometry analysis"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs font-mono text-[#5F6368]">
              <span>
                AGNAA Computational Geometry Workstation • 16-Zone + 32-Pada + 81-Paramasayika Overlay
              </span>
              <span className="font-bold text-[#1C1C72]">
                1,329 Total Checks (1,265 Vāstu + 64 BIS NBC 2026)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* B) INTERACTIVE RULE & SANSKRIT VERSE INSPECTOR                */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section
        id="rule-inspector"
        className="py-20 bg-[#F8F9FA] border-b border-black/[0.06]"
      >
        <div className="max-w-[1140px] mx-auto px-5 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/[0.08] pb-6">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#7B2DBF] uppercase font-bold">
                17-Category Rule Manifest &amp; Canonical Shloka Engine
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1C72] mt-1">
                Interactive Rule &amp; Sanskrit Verse Inspector
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5F6368] max-w-md">
              Inspect verbatim Devanagari verses, cross-treatise consensus tiers, deterministic Shapely thresholds, and non-demolition remediation protocols.
            </p>
          </div>

          {/* 3-Tier Consensus Model */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-black/[0.08] space-y-1.5">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-700">
                Tier 1 • Non-Negotiables
              </span>
              <p className="text-sm text-[#2C2C2E] leading-relaxed">
                {VASTU_ENGINE_MANIFEST.consensus_model.tier_1_non_negotiables}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-black/[0.08] space-y-1.5">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                Tier 2 • Major Standards
              </span>
              <p className="text-sm text-[#2C2C2E] leading-relaxed">
                {VASTU_ENGINE_MANIFEST.consensus_model.tier_2_major_standards}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-black/[0.08] space-y-1.5">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#7B2DBF]">
                Tier 3 • Regional Mastery &amp; NBC
              </span>
              <p className="text-sm text-[#2C2C2E] leading-relaxed">
                {VASTU_ENGINE_MANIFEST.consensus_model.tier_3_premium_unique}
              </p>
            </div>
          </div>

          {/* All 17 Categories Matrix Selector */}
          <div className="rounded-3xl bg-white border border-black/[0.08] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C1C72]">
                All 17 Audit Categories ({VASTU_ENGINE_MANIFEST.total_rules} Rules /{' '}
                {VASTU_ENGINE_MANIFEST.total_checks.toLocaleString()} Checks)
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategoryId('ALL')}
                className={`text-xs font-mono font-bold px-3.5 py-2 min-h-[34px] rounded-full border transition-all self-start sm:self-auto cursor-pointer ${
                  selectedCategoryId === 'ALL'
                    ? 'bg-[#1C1C72] text-white border-[#1C1C72]'
                    : 'bg-[#F8F9FA] text-[#5F6368] border-black/[0.08] hover:text-[#1C1C72]'
                }`}
              >
                Show All Curated Shloka Rules ({CANONICAL_VASTU_RULES.length})
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {VASTU_ENGINE_MANIFEST.categories.map((cat) => {
                const isSelected = selectedCategoryId === cat.id;
                const curatedCount = categoryRuleCounts[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setSelectedCategoryId(isSelected ? 'ALL' : cat.id)
                    }
                    className={`text-left p-3.5 rounded-2xl border transition-all ${
                      isSelected
                        ? 'bg-[#1C1C72] text-white border-[#1C1C72] shadow-sm'
                        : 'bg-[#F8F9FA] text-[#1D1D1F] border-black/[0.06] hover:border-[#7B2DBF]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-mono font-bold uppercase ${
                          isSelected ? 'text-purple-200' : 'text-[#7B2DBF]'
                        }`}
                      >
                        {cat.shortCode} • {cat.checks_count} Checks
                      </span>
                      {curatedCount > 0 && (
                        <span
                          className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-[#7B2DBF]/10 text-[#7B2DBF]'
                          }`}
                        >
                          {curatedCount} Shlokas
                        </span>
                      )}
                    </div>
                    <div
                      className={`text-xs font-bold mt-1 line-clamp-1 ${
                        isSelected ? 'text-white' : 'text-[#1C1C72]'
                      }`}
                    >
                      {cat.name}
                    </div>
                    <div
                      className={`text-xs font-mono mt-0.5 line-clamp-1 ${
                        isSelected ? 'text-slate-300' : 'text-[#5F6368]'
                      }`}
                    >
                      {cat.rules_count} Rules • {cat.consensus_tier}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Tier Filter Controls */}
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5F6368]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Sanskrit shloka, treatise (Brihat Samhita, Matsya Purana), rule ID, zone (SE, SW, NE), or remedy..."
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-black/[0.1] text-xs sm:text-sm text-[#1C1C72] focus:outline-none focus:border-[#7B2DBF]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#5F6368] inline-flex items-center gap-1 mr-1">
                <Filter size={13} /> Tier / Severity:
              </span>
              {(
                [
                  { id: 'ALL', label: 'All' },
                  { id: 'TIER_1', label: 'Tier 1 (Universal)' },
                  { id: 'TIER_2', label: 'Tier 2 (Major)' },
                  { id: 'FATAL_CRITICAL', label: 'Fatal / Critical' },
                  { id: 'AUSPICIOUS', label: 'Auspicious A' },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setSelectedTierFilter(pill.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition-all ${
                    selectedTierFilter === pill.id
                      ? 'bg-[#7B2DBF] text-white border-[#7B2DBF]'
                      : 'bg-white text-[#5F6368] border-black/[0.08] hover:text-[#1C1C72]'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Category Info Card if category has manifest metadata but no curated verses in extract */}
          {selectedCategoryMeta && filteredRules.length === 0 && (
            <div className="rounded-3xl bg-white border border-black/[0.08] p-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#7B2DBF] uppercase">
                  {selectedCategoryMeta.shortCode} • {selectedCategoryMeta.file}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F8F9FA] border border-black/[0.08] text-xs font-mono font-bold text-[#1C1C72]">
                  {selectedCategoryMeta.rules_count} Rules •{' '}
                  {selectedCategoryMeta.checks_count} Parametric Checks
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#1C1C72]">
                {selectedCategoryMeta.name}
              </h3>
              <p className="text-sm text-[#2C2C2E] leading-relaxed">
                Consensus Classification: <strong className="text-[#1C1C72]">{selectedCategoryMeta.consensus_tier}</strong>. Full geometry checks for this domain execute in our deterministic CAD audit pipeline (as demonstrated in the Nupur Unit 110 Scorecard below).
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategoryId('ALL');
                  setSelectedTierFilter('ALL');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-full bg-[#1C1C72] text-white text-xs font-mono font-bold hover:bg-[#7B2DBF] transition-colors"
              >
                Reset Filter to View All {CANONICAL_VASTU_RULES.length} Canonical Shloka Rules
              </button>
            </div>
          )}

          {/* Canonical Rules List */}
          <div className="space-y-6">
            {filteredRules.map((rule) => {
              const sev = getSeverityBadge(rule.severity);
              return (
                <article
                  key={rule.id}
                  className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 shadow-xs space-y-5"
                >
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 border-b border-black/[0.06] pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="font-bold text-[#7B2DBF]">{rule.id}</span>
                        <span className="text-[#5F6368]">•</span>
                        <span className="text-[#5F6368] font-semibold">
                          {rule.category}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#1C1C72]">
                        {rule.name}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="px-3 py-1 rounded-full bg-[#1C1C72] text-white text-xs font-mono font-bold">
                        {rule.treatise} • {rule.chapter_verse}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#7B2DBF]/10 text-[#7B2DBF] text-xs font-mono font-bold">
                        Tier {rule.consensus_tier} ({rule.consensus_count}/7)
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full border text-xs font-mono font-bold ${sev.classes}`}
                      >
                        {sev.label}
                      </span>
                    </div>
                  </div>

                  {/* Sanskrit Shloka & Translation */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#F9F7FD] to-[#F8F9FA] border border-[#7B2DBF]/20 p-5 space-y-2.5">
                    <div className="text-xs font-mono uppercase tracking-widest text-[#7B2DBF] font-bold">
                      Verbatim Devanagari Shloka
                    </div>
                    <p className="text-lg sm:text-xl font-semibold text-[#1C1C72] leading-relaxed">
                      {rule.sanskrit_text}
                    </p>
                    <p className="text-sm text-[#2C2C2E] leading-relaxed pt-2 border-t border-black/[0.06]">
                      <strong className="text-[#1C1C72]">Translation:</strong>{' '}
                      {rule.translation}
                    </p>
                  </div>

                  {/* CAD Params + Remedies + Bioclimatic */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-5 rounded-2xl bg-[#F8F9FA] border border-black/[0.06] p-4 space-y-2.5">
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C1C72] flex items-center gap-1.5">
                        <Compass size={13} className="text-[#2563EB]" />
                        <span>Geometric &amp; CAD Validation Thresholds</span>
                      </div>
                      <div className="space-y-2">
                        {Object.entries(rule.cad_validation).map(([k, v]) => (
                          <div
                            key={k}
                            className="p-2.5 rounded-xl bg-white border border-black/[0.05] text-xs"
                          >
                            <span className="block text-xs font-mono uppercase text-[#5F6368]">
                              {formatParamLabel(k)}
                            </span>
                            <span className="font-mono font-semibold text-[#1C1C72] break-words">
                              {formatParamValue(v)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-[#F8F9FA] border border-black/[0.06] p-4 space-y-2">
                          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C1C72] flex items-center gap-1.5">
                            <Layers size={13} className="text-[#2563EB]" />
                            <span>Physical Remedies</span>
                          </div>
                          <ul className="space-y-1.5 text-sm text-[#2C2C2E] leading-relaxed">
                            {rule.physical_remedies.map((item, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <CheckCircle2
                                  size={13}
                                  className="text-emerald-600 shrink-0 mt-0.5"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-2xl bg-[#F8F9FA] border border-black/[0.06] p-4 space-y-2">
                          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7B2DBF] flex items-center gap-1.5">
                            <Sparkles size={13} className="text-[#7B2DBF]" />
                            <span>Non-Demolition Virtual Remedies</span>
                          </div>
                          <ul className="space-y-1.5 text-sm text-[#2C2C2E] leading-relaxed">
                            {rule.virtual_remedies.map((item, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <CheckCircle2
                                  size={13}
                                  className="text-[#7B2DBF] shrink-0 mt-0.5"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#F8F9FA] border border-black/[0.06] p-4 space-y-1.5">
                        <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C1C72] flex items-center gap-1.5">
                          <ShieldCheck size={13} className="text-emerald-600" />
                          <span>Bioclimatic &amp; Environmental Physics Rationale</span>
                        </div>
                        <p className="text-sm text-[#2C2C2E] leading-relaxed">
                          {rule.bioclimatic_rationale}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* C) NUPUR UNIT 110 CASE STUDY PROTOTYPE WALKTHROUGH            */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section
        id="nupur-case-study"
        className="py-20 bg-white border-b border-black/[0.06]"
      >
        <div className="max-w-[1140px] mx-auto px-5 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/[0.08] pb-6">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#2563EB] uppercase font-bold">
                Verified Prototype • {NUPUR_CASE_STUDY_SUMMARY.caseRef}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1C72] mt-1">
                {NUPUR_CASE_STUDY_SUMMARY.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5F6368] max-w-md">
              {NUPUR_CASE_STUDY_SUMMARY.location} • 8-stage diagnostic audit raising compliance from 63.2% to 94.8% with zero structural demolition.
            </p>
          </div>

          {/* Key Prototype KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.08]">
              <span className="text-xs font-mono uppercase text-[#5F6368] font-bold">
                Geodetic Azimuth / Tilt
              </span>
              <div className="text-xl font-bold text-[#1C1C72] mt-1">
                {NUPUR_CASE_STUDY_SUMMARY.geodeticAzimuth}
              </div>
              <span className="text-xs font-mono text-[#7B2DBF] font-semibold">
                {NUPUR_CASE_STUDY_SUMMARY.planRotation} Mandala Rotation
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.08]">
              <span className="text-xs font-mono uppercase text-[#5F6368] font-bold">
                Composite Score Lift
              </span>
              <div className="text-xl font-bold text-[#1C1C72] mt-1">
                {NUPUR_CASE_STUDY_SUMMARY.baselineComposite} →{' '}
                <span className="text-emerald-600">
                  {NUPUR_CASE_STUDY_SUMMARY.remediatedComposite}
                </span>
              </div>
              <span className="text-xs font-mono text-emerald-700 font-semibold">
                {NUPUR_CASE_STUDY_SUMMARY.netCompositeGain} across 1,265 checks
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.08]">
              <span className="text-xs font-mono uppercase text-[#5F6368] font-bold">
                Structural Demolition
              </span>
              <div className="text-xl font-bold text-[#1C1C72] mt-1">
                {NUPUR_CASE_STUDY_SUMMARY.demolitionPercent}
              </div>
              <span className="text-xs font-mono text-[#5F6368]">
                100% Non-Demolition Protocol
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.08]">
              <span className="text-xs font-mono uppercase text-[#5F6368] font-bold">
                Top Category Recovery
              </span>
              <div className="text-xl font-bold text-emerald-700 mt-1">
                +54.0% / +52.0%
              </div>
              <span className="text-xs font-mono text-[#5F6368]">
                CAT-14 Plumbing &amp; CAT-06 Vedha
              </span>
            </div>
          </div>

          {/* Interactive Step-by-Step Artifact Viewer */}
          <div className="rounded-3xl border border-black/[0.08] bg-[#F8F9FA] p-5 sm:p-8 space-y-6">
            {/* Step Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {NUPUR_WALKTHROUGH_STEPS.map((step, idx) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveWalkthroughIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition-all ${
                    idx === activeWalkthroughIdx
                      ? 'bg-[#1C1C72] text-white border-[#1C1C72]'
                      : 'bg-white text-[#5F6368] border-black/[0.08] hover:text-[#1C1C72]'
                  }`}
                >
                  {step.stepNumber}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Zero-Crop Image Frame */}
              <div className="lg:col-span-8 rounded-2xl bg-white border border-black/[0.08] p-3">
                <div
                  className={`relative w-full ${currentStep.aspectClass} max-h-[560px] mx-auto overflow-hidden rounded-xl bg-white`}
                >
                  <Image
                    src={currentStep.image}
                    alt={`${currentStep.stepNumber}: ${currentStep.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Step Context & Prev/Next */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl bg-white border border-black/[0.08] p-5 space-y-3">
                  <div className="text-xs font-mono font-bold text-[#7B2DBF] uppercase">
                    {currentStep.stepNumber} • {currentStep.subtitle}
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C72]">
                    {currentStep.title}
                  </h3>
                  <p className="text-sm text-[#2C2C2E] leading-relaxed">
                    {currentStep.caption}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-black/[0.06] text-xs text-[#1C1C72]">
                    {currentStep.keyFindings.map((finding, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2
                          size={14}
                          className="text-emerald-600 shrink-0 mt-0.5"
                        />
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveWalkthroughIdx((prev) =>
                        prev === 0
                          ? NUPUR_WALKTHROUGH_STEPS.length - 1
                          : prev - 1
                      )
                    }
                    className="flex-1 py-2.5 px-4 rounded-xl bg-white border border-black/[0.08] text-xs font-mono font-bold text-[#1C1C72] hover:bg-[#F1F3F4] inline-flex items-center justify-center gap-1.5"
                  >
                    <ArrowLeft size={14} />
                    <span>Previous Step</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveWalkthroughIdx((prev) =>
                        prev === NUPUR_WALKTHROUGH_STEPS.length - 1
                          ? 0
                          : prev + 1
                      )
                    }
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#1C1C72] text-white text-xs font-mono font-bold hover:bg-[#7B2DBF] transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Next Step</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip for All 8 Prototype Exhibits */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 pt-2">
              {NUPUR_WALKTHROUGH_STEPS.map((step, idx) => {
                const isSelected = idx === activeWalkthroughIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveWalkthroughIdx(idx)}
                    className={`rounded-xl p-1.5 border text-left transition-all ${
                      isSelected
                        ? 'bg-white border-[#7B2DBF] ring-2 ring-[#7B2DBF]/20'
                        : 'bg-white/70 border-black/[0.06] hover:border-black/20'
                    }`}
                  >
                    <div className="relative w-full aspect-[16/10] bg-[#F8F9FA] rounded-lg overflow-hidden">
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        sizes="160px"
                        className="object-contain"
                      />
                    </div>
                    <div className="text-xs font-mono font-bold text-[#1C1C72] mt-1 truncate">
                      {step.stepNumber}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Complete 16-Category Quantitative Audit Scorecard Table */}
          <div className="rounded-3xl border border-black/[0.08] bg-white overflow-hidden shadow-xs">
            <div className="p-5 sm:p-6 bg-[#F8F9FA] border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-[#1C1C72]">
                  Complete 16-Category Audit Scorecard (1,265 Checks)
                </h3>
                <p className="text-xs text-[#5F6368]">
                  Empirical before-and-after verification from Unit 110 Page 31 Scorecard.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold self-start sm:self-center">
                63.2% → 94.8% (+31.6% Net Gain)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-black/[0.06] bg-[#F8F9FA]/60 font-mono text-[10px] uppercase text-[#5F6368]">
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Audit Domain</th>
                    <th className="py-3 px-4 text-right">Checks</th>
                    <th className="py-3 px-4 text-right">Baseline</th>
                    <th className="py-3 px-4 text-right">Remediated</th>
                    <th className="py-3 px-4 text-right">Net Gain</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05]">
                  {NUPUR_SCORECARD_ROWS.map((row) => (
                    <tr key={row.categoryRef} className="hover:bg-[#F8F9FA]">
                      <td className="py-2.5 px-4 font-mono font-bold text-[#1C1C72]">
                        {row.categoryRef}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-[#1D1D1F]">
                        {row.auditDomain}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-right text-[#5F6368]">
                        {row.checksRun}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-right text-rose-700 font-semibold">
                        {row.baselineScore.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-4 font-mono text-right text-emerald-700 font-bold">
                        {row.remediatedScore.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-4 font-mono text-right text-[#7B2DBF] font-bold">
                        +{row.netGain.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-bold">
                          {row.finalStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#1C1C72] text-white font-mono font-bold">
                    <td className="py-3 px-4" colSpan={2}>
                      TOTAL / COMPOSITE COMPLIANCE
                    </td>
                    <td className="py-3 px-4 text-right">1,265</td>
                    <td className="py-3 px-4 text-right text-rose-300">63.2%</td>
                    <td className="py-3 px-4 text-right text-emerald-300">94.8%</td>
                    <td className="py-3 px-4 text-right text-purple-200">+31.6%</td>
                    <td className="py-3 px-4 text-emerald-300">
                      EXECUTIVE CERTIFIED
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* D) INTERNATIONAL FORENSIC BENCHMARKS                          */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#F8F9FA] border-b border-black/[0.06]">
        <div className="max-w-[1140px] mx-auto px-5 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/[0.08] pb-6">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#7B2DBF] uppercase font-bold">
                Macro-Urban &amp; Corporate Site Forensics
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1C72] mt-1">
                International Forensic Benchmarks
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FORENSIC_BENCHMARKS.map((bm) => (
                <button
                  key={bm.id}
                  type="button"
                  onClick={() => setActiveBenchmarkId(bm.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-bold border transition-all ${
                    bm.id === currentBenchmark.id
                      ? 'bg-[#1C1C72] text-white border-[#1C1C72]'
                      : 'bg-white text-[#5F6368] border-black/[0.08] hover:text-[#1C1C72]'
                  }`}
                >
                  {bm.id === 'sears-roebuck'
                    ? 'Sears Roebuck (Chicago)'
                    : 'UB City / Kingfisher (Bengaluru)'}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-black/[0.08] p-5 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-bold text-[#7B2DBF] uppercase flex items-center gap-1.5">
                  <Globe size={13} />
                  <span>
                    {currentBenchmark.location} • {currentBenchmark.domain}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#1C1C72] mt-1">
                  {currentBenchmark.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold">
                  {currentBenchmark.beforeScore}
                </span>
                <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono font-bold">
                  {currentBenchmark.afterScore}
                </span>
              </div>
            </div>

            {/* Zero-Crop Exact Aspect Image */}
            <div className="rounded-2xl bg-[#0A0D1A] p-2 sm:p-3 border border-black/[0.1]">
              <div
                className={`relative w-full ${currentBenchmark.aspectClass} rounded-xl overflow-hidden`}
              >
                <Image
                  src={currentBenchmark.image}
                  alt={currentBenchmark.title}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1080px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.06] space-y-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C1C72]">
                  Forensic Audit Verdict
                </div>
                <p className="text-sm text-[#2C2C2E] leading-relaxed">
                  {currentBenchmark.verdict}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-black/[0.06] space-y-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7B2DBF]">
                  Key Spatial &amp; Geodetic Observations
                </div>
                <ul className="space-y-1.5 text-xs text-[#5F6368]">
                  {currentBenchmark.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Zap size={13} className="text-[#7B2DBF] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* E) COMMISSION AN AUDIT CTA                                    */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-[780px] mx-auto px-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F9FA] border border-black/[0.08] text-xs font-mono font-bold uppercase tracking-widest text-[#1C1C72]">
            <Building2 size={13} className="text-[#7B2DBF]" />
            <span>SPA Delhi • Council of Architecture CA/2023/161405</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1C1C72]">
            Run a 1,329-Rule CAD Audit on Your Floor Plan.
          </h2>
          <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed">
            Whether designing a greenfield institutional campus, residence, or remediating an existing property without demolition, connect directly with Ar. M. Sridhar Chauhan.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappAuditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#1C1C72] to-[#7B2DBF] text-white text-sm font-bold shadow-md hover:opacity-95 transition-all inline-flex items-center gap-2"
            >
              <MessageCircle size={17} />
              <span>Commission CAD Vāstu Audit (+91 8826214348)</span>
            </a>
            <Link
              href="/calc"
              className="px-6 py-3.5 rounded-full bg-[#F8F9FA] border border-black/[0.08] text-[#1C1C72] text-sm font-bold hover:bg-[#F1F3F4] transition-all inline-flex items-center gap-2"
            >
              <span>Explore 12 Engineering Calculators</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CadVastuWorkbench;
