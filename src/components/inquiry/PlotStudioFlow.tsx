'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { AGNAA_PHONE_DISPLAY, AGNAA_PHONE_TEL } from '@/lib/schema';
import {
  CompassFacingDial,
  computePlotMetrics,
  FACING_OPTIONS,
  FINISH_OPTIONS,
  fmtLakhsCr,
  PLOT_PRESETS,
  PlotIsometricStage,
  ROAD_WIDTH_OPTIONS,
  type PlotConfig,
} from '@/components/inquiry/PlotSvgSimulator';
import { PlotDrawPad, type DrawnPlotSummary } from '@/components/inquiry/PlotDrawPad';

const STEPS = [
  { id: 1, short: 'Plot Size' },
  { id: 2, short: 'Direction' },
  { id: 3, short: 'Floors' },
  { id: 4, short: 'Budget' },
] as const;

const LOCATIONS = [
  'Financial District / Gachibowli',
  'Kokapet / Tellapur',
  'Jubilee Hills / Banjara Hills',
  'Mokila / Shankarpally',
  'Vikarabad District',
  'Other Hyderabad Area',
  'Outside Hyderabad',
] as const;

const PROJECT_TYPES = [
  'New Home / Villa',
  'Apartments',
  'Hospital / Commercial',
  'Interiors',
] as const;

function floorTypeLabel(floors: number, hasStilt: boolean): string {
  if (floors <= 2) return hasStilt ? 'Independent Family Home' : 'Duplex / Family Home';
  if (floors <= 4) return 'Multi-Floor Residence';
  if (floors <= 6) return 'Boutique Apartments';
  return 'High-Rise Development';
}

export interface PlotStudioState {
  plot: PlotConfig;
  metrics: ReturnType<typeof computePlotMetrics>;
  waUrl: string;
}

export function PlotStudioFlow({
  rulesHref = '#plot-details',
  onMetricsChange,
  showDetailsSection = false,
}: {
  rulesHref?: string;
  onMetricsChange?: (state: PlotStudioState) => void;
  showDetailsSection?: boolean;
}) {
  const [step, setStep] = useState<number>(1);
  const [sizeTab, setSizeTab] = useState<'presets' | 'draw'>('presets');
  const [detailTab, setDetailTab] = useState<'ghmc' | 'basics'>('ghmc');
  const [showCallback, setShowCallback] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [drawnPlot, setDrawnPlot] = useState<DrawnPlotSummary | null>(null);

  const [plot, setPlot] = useState<PlotConfig>({
    facing: 'E',
    widthFt: 45,
    depthFt: 60,
    roadWidthFt: 30,
    isCorner: false,
    floors: 3,
    hasStilt: true,
    finishTier: 'standard',
  });

  const [formData, setFormData] = useState({
    projectType: 'New Home / Villa',
    location: 'Financial District / Gachibowli',
    name: '',
    phone: '',
    details: '',
    website: '', // honeypot
  });

  const patchPlot = (patch: Partial<PlotConfig>) =>
    setPlot((prev) => ({ ...prev, ...patch }));

  const handleDrawnApply = (summary: DrawnPlotSummary | null) => {
    setDrawnPlot(summary);
    if (summary) {
      patchPlot({
        widthFt: summary.widthFt,
        depthFt: summary.depthFt,
        customPolygon: summary.polygon,
        customAreaSqFt: summary.areaSqFt,
      });
    } else {
      patchPlot({
        customPolygon: undefined,
        customAreaSqFt: undefined,
      });
    }
  };

  const metrics = useMemo(() => computePlotMetrics(plot), [plot]);
  const facingMeta = FACING_OPTIONS.find((f) => f.dir === plot.facing) || FACING_OPTIONS[2];

  const plotSummaryLine = plot.customPolygon
    ? `Custom drawn (${plot.customPolygon.length} corners · ~${plot.widthFt}×${plot.depthFt} ft · ${metrics.areaSqYds} sq yds)`
    : `${plot.widthFt}×${plot.depthFt} ft (${metrics.areaSqYds} sq yds)`;
  const budgetRangeLine =
    metrics.ghmc.envelopeWarning && metrics.ghmc.isHighRise
      ? 'Plot needs feasibility check for this height'
      : `${fmtLakhsCr(metrics.lowEstimate)} – ${fmtLakhsCr(metrics.highEstimate)}`;

  const waText = useMemo(() => {
    const g = metrics.ghmc;
    const lines = [
      `Hi Ar. Sridhar, I'd like a free cost & layout review for my plot${referenceId ? ` (${referenceId})` : ''}:`,
      `• Plot: ${plotSummaryLine}`,
      `• Facing: ${facingMeta.label} (${plot.facing})${plot.isCorner ? ' · Corner (2 roads)' : ''}`,
      `• Road: ${plot.roadWidthFt === 100 ? '100 ft+' : `${plot.roadWidthFt} ft`}`,
      `• Floors: ${metrics.floorLabel} (~${metrics.builtUpSqFt.toLocaleString('en-IN')} sq ft)`,
      `• Budget level: ${metrics.finish.label} (₹${metrics.finish.rate.toLocaleString('en-IN')}/sft · ${budgetRangeLine})`,
      `• Quick GHMC check: ${g.approvalTier} (Setbacks F ${g.frontM}m / R ${g.rearM}m / S ${g.leftM}m)`,
      `• Project: ${formData.projectType}`,
      `• Area: ${formData.location}`,
      formData.name ? `• Name: ${formData.name}` : null,
      formData.phone ? `• Phone: ${formData.phone}` : null,
      formData.details ? `• Notes: ${formData.details}` : null,
    ];
    return lines.filter((l): l is string => l !== null).join('\n');
  }, [budgetRangeLine, facingMeta.label, formData, metrics, plot, plotSummaryLine, referenceId]);

  const quoteUrl = `/estimate?sqft=${metrics.builtUpSqFt}&tier=${plot.finishTier === 'economic' ? 'basic' : plot.finishTier}`;

  const waUrl = `https://wa.me/918826214348?text=${encodeURIComponent(waText)}`;

  React.useEffect(() => {
    onMetricsChange?.({ plot, metrics, waUrl });
  }, [metrics, onMetricsChange, plot, waUrl]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Please enter your name and phone number so we can call you back.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          plotSize: plotSummaryLine,
          facing: `${facingMeta.label} (${plot.facing})`,
          roadWidthFt: plot.roadWidthFt,
          isCorner: plot.isCorner,
          floors: metrics.floorLabel,
          finishTier: metrics.finish.label,
          estimatedBuiltUp: `${metrics.builtUpSqFt.toLocaleString('en-IN')} sq ft`,
          estimatedBudget: budgetRangeLine,
          budget: metrics.budgetBracket,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not save your request. Please tap WhatsApp directly.');
      } else {
        setReferenceId(data.id);
      }
    } catch {
      setError('Network issue. Please tap WhatsApp directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceId) {
    return (
      <div className="rounded-[28px] bg-[#F5F5F7]/70 border border-black/[0.06] px-6 py-14 text-center space-y-6">
        <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7 text-emerald-700" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
            Saved · {referenceId}
          </p>
          <h2 className="text-[28px] font-semibold tracking-[-0.03em] leading-[1.1]">
            Got it, {formData.name}.
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#55575E] max-w-[44ch] mx-auto">
            Ar. Sridhar will personally review your {metrics.areaSqYds} sq yd {facingMeta.label}-facing plot and reach out shortly.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-[14.5px] font-medium transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send on WhatsApp Now</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={AGNAA_PHONE_TEL}
            className="inline-flex items-center px-5 py-3.5 rounded-full bg-white border border-black/[0.12] hover:border-black/[0.3] text-[14px] font-medium"
          >
            Call {AGNAA_PHONE_DISPLAY}
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT: Clean Big 3D Rotatable Model + ViewCube */}
        <div className="lg:col-span-7">
          <PlotIsometricStage config={plot} rulesHref={rulesHref} />
        </div>

        {/* RIGHT: Single Calm Page-by-Page Step Card (One Question at a Time!) */}
        <div className="lg:col-span-5 flex flex-col justify-between min-h-[460px] lg:pt-2 space-y-8">
          <div className="space-y-6">
            {/* Quiet 4-step clickable progress row */}
            <div className="flex items-center justify-between gap-2">
              {STEPS.map((s) => {
                const active = s.id === step;
                const done = s.id < step;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStep(s.id)}
                    className="flex-1 text-left space-y-1.5 group"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-colors ${
                        active
                          ? 'bg-[#0B0C10]'
                          : done
                            ? 'bg-[#15803D]'
                            : 'bg-black/[0.08] group-hover:bg-black/[0.2]'
                      }`}
                    />
                    <span
                      className={`block text-[11.5px] font-medium transition-colors ${
                        active ? 'text-[#0B0C10]' : done ? 'text-[#15803D]' : 'text-[#8E8E93]'
                      }`}
                    >
                      {s.short}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* PAGE 1: Plot Size OR Draw Plot (FIRST!) */}
            {step === 1 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-[26px] font-semibold tracking-[-0.03em] leading-[1.12]">
                    How big is your plot?
                  </h2>
                  <p className="text-[14px] text-[#6E6E73]">
                    Pick a common size, adjust exact feet, or trace the shape.
                  </p>
                </div>

                <div className="inline-flex items-center p-1 rounded-full bg-[#F5F5F7] text-[12.5px]">
                  <button
                    type="button"
                    onClick={() => setSizeTab('presets')}
                    className={`px-4 py-1.5 rounded-full font-medium transition-colors ${
                      sizeTab === 'presets'
                        ? 'bg-white text-[#0B0C10] shadow-sm'
                        : 'text-[#6E6E73] hover:text-[#0B0C10]'
                    }`}
                  >
                    Common sizes
                  </button>
                  <button
                    type="button"
                    onClick={() => setSizeTab('draw')}
                    className={`px-4 py-1.5 rounded-full font-medium transition-colors ${
                      sizeTab === 'draw'
                        ? 'bg-white text-[#0B0C10] shadow-sm'
                        : 'text-[#6E6E73] hover:text-[#0B0C10]'
                    }`}
                  >
                    Draw shape
                  </button>
                </div>

                {sizeTab === 'draw' ? (
                  <PlotDrawPad activeSummary={drawnPlot} onApply={handleDrawnApply} />
                ) : (
                  <div className="space-y-5">
                    <div className="grid grid-cols-3 gap-2.5">
                      {PLOT_PRESETS.map((preset) => {
                        const active =
                          !plot.customPolygon && plot.widthFt === preset.w && plot.depthFt === preset.d;
                        return (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => {
                              setDrawnPlot(null);
                              patchPlot({
                                widthFt: preset.w,
                                depthFt: preset.d,
                                customPolygon: undefined,
                                customAreaSqFt: undefined,
                              });
                            }}
                            className={`py-3.5 px-3 rounded-2xl border text-center transition-all ${
                              active
                                ? 'border-[#0B0C10] ring-1 ring-[#0B0C10] bg-white'
                                : 'border-black/[0.1] bg-white hover:border-black/[0.28]'
                            }`}
                          >
                            <span className="block text-[16px] font-semibold tabular-nums text-[#0B0C10]">
                              {preset.label}
                            </span>
                            <span className="block text-[11px] text-[#6E6E73]">{preset.unit}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-4">
                      <label className="block space-y-1.5">
                        <div className="flex justify-between text-[13px]">
                          <span className="text-[#6E6E73]">Front width</span>
                          <span className="font-semibold tabular-nums">{plot.widthFt} ft</span>
                        </div>
                        <input
                          type="range"
                          min={20}
                          max={160}
                          step={1}
                          value={plot.widthFt}
                          onChange={(e) => {
                            setDrawnPlot(null);
                            patchPlot({
                              widthFt: Number(e.target.value),
                              customPolygon: undefined,
                              customAreaSqFt: undefined,
                            });
                          }}
                          className="w-full accent-[#0B0C10] cursor-pointer"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <div className="flex justify-between text-[13px]">
                          <span className="text-[#6E6E73]">Depth (front to back)</span>
                          <span className="font-semibold tabular-nums">{plot.depthFt} ft</span>
                        </div>
                        <input
                          type="range"
                          min={25}
                          max={200}
                          step={1}
                          value={plot.depthFt}
                          onChange={(e) => {
                            setDrawnPlot(null);
                            patchPlot({
                              depthFt: Number(e.target.value),
                              customPolygon: undefined,
                              customAreaSqFt: undefined,
                            });
                          }}
                          className="w-full accent-[#0B0C10] cursor-pointer"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PAGE 2: Road Facing */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <h2 className="text-[26px] font-semibold tracking-[-0.03em] leading-[1.12]">
                    Which side does the road touch?
                  </h2>
                  <p className="text-[14px] text-[#6E6E73]">
                    Tap a direction to see sunlight and road placement on the model.
                  </p>
                </div>

                <CompassFacingDial
                  value={plot.facing}
                  onChange={(dir) => patchPlot({ facing: dir })}
                />

                <label className="pt-4 border-t border-black/[0.07] flex items-center justify-between gap-4 cursor-pointer select-none">
                  <div>
                    <span className="block text-[14.5px] font-medium text-[#0B0C10]">
                      Corner plot (2 roads)
                    </span>
                    <span className="block text-[12.5px] text-[#6E6E73]">
                      We automatically add the second road &amp; setback.
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={plot.isCorner}
                    onClick={() => patchPlot({ isCorner: !plot.isCorner })}
                    className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                      plot.isCorner ? 'bg-[#0B0C10]' : 'bg-black/[0.14]'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        plot.isCorner ? 'translate-x-[22px]' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </label>
              </div>
            )}

            {/* PAGE 3: Floors (1–10) & Road Width */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-[26px] font-semibold tracking-[-0.03em] leading-[1.12]">
                    How many floors are you thinking?
                  </h2>
                  <p className="text-[14px] text-[#6E6E73]">
                    {floorTypeLabel(plot.floors, plot.hasStilt)} · watch the building grow live.
                  </p>
                </div>

                <label className="block space-y-2.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13.5px] text-[#6E6E73]">Floors above parking</span>
                    <span className="text-[18px] font-semibold tabular-nums text-[#0B0C10]">
                      {metrics.floorLabel}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={plot.floors}
                    onChange={(e) => patchPlot({ floors: Number(e.target.value) })}
                    className="w-full accent-[#0B0C10] cursor-pointer"
                    aria-label="Number of floors from 1 to 10"
                  />
                  <div className="flex justify-between text-[11px] text-[#8E8E93] tabular-nums">
                    <span>1</span>
                    <span>3</span>
                    <span>5</span>
                    <span>7</span>
                    <span>10 floors</span>
                  </div>
                </label>

                <div className="flex flex-wrap gap-1.5">
                  {[1, 2, 3, 5, 7, 10].map((f) => {
                    const active = plot.floors === f;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => patchPlot({ floors: f })}
                        className={`px-3.5 py-1.5 rounded-full border text-[12.5px] font-medium transition-colors ${
                          active
                            ? 'bg-[#0B0C10] text-white border-[#0B0C10]'
                            : 'bg-[#F5F5F7] text-[#0B0C10] border-transparent hover:border-black/[0.2]'
                        }`}
                      >
                        {plot.hasStilt ? `S+${f}` : `G+${f - 1}`}
                      </button>
                    );
                  })}
                </div>

                <label className="flex items-center justify-between gap-4 cursor-pointer select-none">
                  <div>
                    <span className="block text-[14.5px] font-medium text-[#0B0C10]">
                      Stilt car parking
                    </span>
                    <span className="block text-[12.5px] text-[#6E6E73]">
                      Open ground parking floor (exempt from height limit)
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={plot.hasStilt}
                    onClick={() => patchPlot({ hasStilt: !plot.hasStilt })}
                    className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                      plot.hasStilt ? 'bg-[#0B0C10]' : 'bg-black/[0.14]'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        plot.hasStilt ? 'translate-x-[22px]' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </label>

                <div className="space-y-2">
                  <span className="block text-[13px] text-[#6E6E73]">Road width in front</span>
                  <div className="flex flex-wrap gap-1.5">
                    {ROAD_WIDTH_OPTIONS.map((rw) => {
                      const active = plot.roadWidthFt === rw;
                      return (
                        <button
                          key={rw}
                          type="button"
                          onClick={() => patchPlot({ roadWidthFt: rw })}
                          className={`px-3.5 py-1.5 rounded-full border text-[12.5px] font-medium transition-colors ${
                            active
                              ? 'bg-[#0B0C10] text-white border-[#0B0C10]'
                              : 'bg-[#F5F5F7] text-[#0B0C10] border-transparent hover:border-black/[0.2]'
                          }`}
                        >
                          {rw === 100 ? '100 ft+' : `${rw} ft`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className={`rounded-2xl px-4 py-3 text-[13px] leading-[1.45] ${
                    metrics.ghmc.isCompliant
                      ? 'bg-emerald-50 text-emerald-900'
                      : 'bg-amber-50 text-amber-900'
                  }`}
                >
                  {metrics.ghmc.isCompliant
                    ? `✓ Looks comfortable for a ${metrics.areaSqYds} sq yd plot (${metrics.ghmc.approvalTier}).`
                    : metrics.ghmc.isHighRise
                      ? `! ${plot.floors} floors typically need a wider road, larger plot, and fire/airport approvals. Ar. Sridhar can suggest the best option.`
                      : `! This height is slightly above usual GHMC limits for your plot size — consider reducing floors or ask us on WhatsApp.`}
                </div>
              </div>
            )}

            {/* PAGE 4: Finish & One-Tap Green WhatsApp Conversion */}
            {step === 4 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-[26px] font-semibold tracking-[-0.03em] leading-[1.12]">
                    Pick your finish &amp; send.
                  </h2>
                  <p className="text-[14px] text-[#6E6E73]">
                    Stage-by-stage payments &amp; original supplier bills. Zero hidden markup.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {FINISH_OPTIONS.map((opt) => {
                    const active = plot.finishTier === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => patchPlot({ finishTier: opt.key })}
                        className={`w-full p-3.5 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${
                          active
                            ? 'border-[#0B0C10] ring-1 ring-[#0B0C10] bg-white'
                            : 'border-black/[0.1] bg-white hover:border-black/[0.28]'
                        }`}
                      >
                        <span
                          className="w-9 h-9 rounded-full shrink-0 border border-black/[0.1]"
                          style={{
                            background: `linear-gradient(135deg, ${opt.swatch} 55%, ${opt.accent} 100%)`,
                          }}
                          aria-hidden="true"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[15px] font-semibold text-[#0B0C10] inline-flex items-center gap-2">
                              {opt.label}
                              {opt.key === 'standard' && (
                                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#55575E]">
                                  Popular
                                </span>
                              )}
                            </span>
                            <span className="text-[13px] font-mono font-semibold text-[#1C1C72] tabular-nums">
                              ₹{opt.rate.toLocaleString('en-IN')}/sft
                            </span>
                          </div>
                          <span className="block text-[12px] text-[#6E6E73] mt-0.5">
                            {opt.note}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <input
                    type="text"
                    placeholder="Your name (optional)"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-xl bg-[#F5F5F7] border border-black/[0.06] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#0B0C10]"
                  />
                  <select
                    aria-label="Project area"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="rounded-xl bg-[#F5F5F7] border border-black/[0.06] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#0B0C10]"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-[15px] font-semibold transition-colors shadow-[0_10px_28px_rgba(21,128,61,0.22)]"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Send My Plot on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <Link
                    href={quoteUrl}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-black/[0.12] hover:border-black/[0.3] bg-white text-[#0B0C10] text-[13.5px] font-medium transition-colors"
                  >
                    <span>See Quantity-Wise Quotation (14 Trades + PDF)</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>

                  <div className="flex items-center justify-center gap-2 text-[12px] text-[#6E6E73]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Free 15-min review · No spam · Direct reply</span>
                  </div>
                </div>

                {!showCallback ? (
                  <button
                    type="button"
                    onClick={() => setShowCallback(true)}
                    className="w-full text-center text-[12.5px] font-medium text-[#55575E] hover:text-[#0B0C10] underline underline-offset-4"
                  >
                    Prefer a phone call instead? Request a callback
                  </button>
                ) : (
                  <form onSubmit={handleSubmit} className="rounded-2xl bg-[#F5F5F7] p-4 space-y-3">
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="hidden"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {PROJECT_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setFormData({ ...formData, projectType: t })}
                          className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium ${
                            formData.projectType === t
                              ? 'bg-[#0B0C10] text-white'
                              : 'bg-white text-[#0B0C10]'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Your name *"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="rounded-xl bg-white border border-black/[0.08] px-3.5 py-2.5 text-[13.5px] outline-none"
                      />
                      <input
                        type="tel"
                        placeholder="Phone number *"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="rounded-xl bg-white border border-black/[0.08] px-3.5 py-2.5 text-[13.5px] outline-none"
                      />
                    </div>
                    {error && <p className="text-[12px] text-red-700">{error}</p>}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[13.5px] font-medium inline-flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                      <span>{submitting ? 'Saving…' : 'Request Free Callback'}</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Clean Step Footer Navigation */}
          {step < 4 ? (
            <div className="pt-5 border-t border-black/[0.07] flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13.5px] font-medium text-[#55575E] hover:text-[#0B0C10] hover:bg-[#F5F5F7]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
              ) : rulesHref !== '#plot-details' ? (
                <Link
                  href={rulesHref}
                  className="text-[12.5px] font-medium text-[#6E6E73] hover:text-[#1C1C72]"
                >
                  See GHMC rules →
                </Link>
              ) : (
                <span className="text-[12px] text-[#8E8E93]">Step 1 of 4</span>
              )}

              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[14px] font-medium transition-colors"
              >
                <span>
                  {step === 1
                    ? 'Next: Direction'
                    : step === 2
                      ? 'Next: Floors'
                      : 'Next: Budget & Send'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6E6E73] hover:text-[#0B0C10]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Adjust floors or plot</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Optional Full Technical Details Band (shown on /start-project) */}
      {showDetailsSection && (
        <section
          id="plot-details"
          className="mt-16 pt-14 border-t border-black/[0.06]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <h2 className="text-[clamp(22px,2.6vw,30px)] font-semibold tracking-[-0.03em]">
                Technical details for your plot.
              </h2>
              <p className="text-[14px] text-[#6E6E73]">
                Optional breakdown — updated live from your selections above.
              </p>
            </div>
            <div className="inline-flex items-center p-1 rounded-full bg-[#F5F5F7] text-[12.5px] self-start">
              <button
                type="button"
                onClick={() => setDetailTab('ghmc')}
                className={`px-4 py-1.5 rounded-full font-medium transition-colors ${
                  detailTab === 'ghmc'
                    ? 'bg-white text-[#0B0C10] shadow-sm'
                    : 'text-[#6E6E73] hover:text-[#0B0C10]'
                }`}
              >
                GHMC &amp; Approvals
              </button>
              <button
                type="button"
                onClick={() => setDetailTab('basics')}
                className={`px-4 py-1.5 rounded-full font-medium transition-colors ${
                  detailTab === 'basics'
                    ? 'bg-white text-[#0B0C10] shadow-sm'
                    : 'text-[#6E6E73] hover:text-[#0B0C10]'
                }`}
              >
                Wall &amp; Size Basics
              </button>
            </div>
          </div>

          {detailTab === 'ghmc' ? (
            <div className="space-y-5">
              {metrics.ghmc.alerts.length > 0 && (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-3.5 space-y-1">
                  {metrics.ghmc.alerts.map((alert, i) => (
                    <p key={i} className="text-[13.5px] text-amber-900">
                      • {alert}
                    </p>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {metrics.ghmc.mandates.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-[#F5F5F7]/75 border border-black/[0.05] px-4 py-3.5 space-y-1"
                  >
                    <span className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#6E6E73]">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.status === 'warn'
                            ? 'bg-amber-500'
                            : item.status === 'info'
                              ? 'bg-[#1C1C72]'
                              : 'bg-emerald-500'
                        }`}
                        aria-hidden="true"
                      />
                      {item.label}
                    </span>
                    <span className="block text-[14.5px] font-semibold text-[#0B0C10]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[12px] text-[#6E6E73]">
                Based on Telangana G.O. Ms. No. 168 ({metrics.ghmc.tableUsed}), G.O. Ms. No. 7, TG-bPASS / BuildNow &amp; NBC 2026. Final setbacks, road-widening lines &amp; NOCs are verified on site before submission.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'Outer Wall', spec: '9" (230 mm)', sub: 'Brick or 200 mm AAC shell' },
                { title: 'Inner Wall', spec: '4.5" (115 mm)', sub: 'Slim room partition' },
                { title: 'RCC Floor Slab', spec: '5"–6" thick', sub: '125–150 mm concrete slab' },
                { title: 'Plinth Height', spec: '+2\'0" (600 mm)', sub: 'Raised above street rain level' },
                { title: 'Ceiling Height', spec: '9\'6"–10\'6"', sub: 'Clear floor-to-slab (min 9\'0")' },
                { title: 'Parapet Wall', spec: '3\'3" (1.0 m)', sub: 'Terrace safety wall' },
                { title: 'Compound Wall', spec: '5\'6" (1.65 m)', sub: 'Boundary with front gate' },
                { title: 'Windows & Light', spec: 'Min 10%', sub: 'Opening vs room floor area' },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-[#F5F5F7]/75 border border-black/[0.05] p-4 space-y-0.5"
                >
                  <span className="block text-[14px] font-semibold text-[#0B0C10]">{card.title}</span>
                  <span className="block text-[12.5px] font-mono text-[#1C1C72]">{card.spec}</span>
                  <span className="block text-[12px] text-[#6E6E73] pt-0.5">{card.sub}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}
