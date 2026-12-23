'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Copy,
  Download,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { AvaMark } from '@/components/AvaMark';
import { AVA_RELEASES } from '@/data/avaReleases';

function WindowsIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M2 3.5L10.9 2.3v8.6H2V3.5zm9.9-1.4L22 0.7v10.2H11.9V2.1zM2 12.1h8.9v8.6L2 19.5v-7.4zm9.9 0H22v10.2l-10.1-1.4v-8.8z" />
    </svg>
  );
}

function AppleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

const PILLARS = [
  {
    id: 'lifetime-free',
    icon: Sparkles,
    iconWrap: 'bg-[#2264E5]/15 border-[#2264E5]/35 text-[#7DA8FF]',
    title: 'Lifetime Free',
    description:
      '$0 / ₹0 forever. No monthly Wispr-style subscription or word limits.',
  },
  {
    id: 'beats-paid',
    icon: Zap,
    iconWrap: 'bg-[#6B25D6]/20 border-[#6B25D6]/40 text-[#C4A8FF]',
    title: 'Beats Paid Apps',
    description:
      'Powered by Rust + NVIDIA Parakeet AI (~270ms latency, 25 languages, smart punctuation & formatting, works inside WhatsApp, Gmail, Slack, Docs, Notion, VS Code & every app).',
  },
  {
    id: 'private',
    icon: ShieldCheck,
    iconWrap: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300',
    title: '100% Private — Privacy Is Ensured',
    description:
      'Everything runs locally on your CPU. Your microphone audio never leaves your device. No account login required.',
  },
] as const;

const ONBOARDING_STEPS = [
  {
    step: '01',
    content: <>Install AVA &amp; open once</>,
  },
  {
    step: '02',
    content: (
      <>
        Hold <kbd className="px-1.5 py-0.5 rounded bg-white/[0.08] border border-white/15 font-mono text-[11px] text-white whitespace-nowrap">Ctrl + Win</kbd>{' '}
        <span className="text-[#9AA3B8]">(Windows)</span> or{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-white/[0.08] border border-white/15 font-mono text-[11px] text-white whitespace-nowrap">Ctrl + Space</kbd>{' '}
        <span className="text-[#9AA3B8]">(Mac)</span> in any app
      </>
    ),
  },
  {
    step: '03',
    content: <>Speak naturally — release to paste clean text instantly</>,
  },
] as const;

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DA8FF]';

export function AvaHero({ children }: { children?: React.ReactNode }) {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [hoverReactive, setHoverReactive] = useState(false);
  const [macNoticeOpen, setMacNoticeOpen] = useState(false);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(AVA_RELEASES.upiId);
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      setCopiedUpi(false);
    }
  };

  return (
    <div className="relative bg-[#08090C] text-white border-b border-white/10 overflow-x-clip">
      {/* Subtle architectural ambient glow — single anchored light source */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[18%] w-[680px] h-[420px] opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 38% 45%, #2264E5 0%, #6B25D6 52%, transparent 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Integrated header slot (SiteHeader theme="dark") */}
      <div className="relative z-10">{children}</div>

      <section
        aria-labelledby="ava-hero-heading"
        className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-10 pt-5 sm:pt-6 lg:pt-7 pb-5 sm:pb-6"
      >
        <div className="grid grid-cols-12 gap-y-6 lg:gap-x-[max(2.5vw,24px)] items-start">
          {/* Left Column: Opening Message + Downloads */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-3.5 sm:gap-4">
            {/* Eyebrow badge */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F1016] border border-white/10 text-[11px] font-mono font-medium uppercase tracking-[0.15em] text-[#E2E8F0]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" aria-hidden="true" />
                100% PRIVATE · LOCAL AI · ZERO CLOUD
              </span>
            </div>

            {/* Product identity lockup */}
            <div
              className="inline-flex items-center gap-3 w-fit"
              onMouseEnter={() => setHoverReactive(true)}
              onMouseLeave={() => setHoverReactive(false)}
            >
              <div className="p-1.5 rounded-xl bg-[#0F1016] border border-white/10 shadow-[0_8px_28px_rgba(34,100,229,0.22)]">
                <AvaMark className="w-7 h-7 sm:w-8 sm:h-8" reactive={hoverReactive} label="AVA by AGNAA mark" />
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className="text-[15px] font-medium tracking-[0.01em] text-white">
                  AVA — AGNAA VOICE AGENT
                </span>
                <span className="text-[12px] font-mono text-[#9AA3B8]">
                  Desktop AI Voice-to-Text · Agnaa Design Studio
                </span>
              </div>
            </div>

            {/* Main headline */}
            <h1
              id="ava-hero-heading"
              className="text-[clamp(32px,4.0vw,56px)] font-medium leading-[1.04] tracking-[-0.03em] text-white max-w-[18ch]"
            >
              Speak Naturally. Type 3× Faster.{' '}
              <span className="bg-gradient-to-r from-[#7AA7FF] via-[#A98BFF] to-[#C8B5FF] bg-clip-text text-transparent">
                Lifetime Free.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-[15px] sm:text-[16.5px] leading-[1.52] text-[#9AA3B8] max-w-[56ch]">
              AVA delivers the speed and accuracy of top paid dictation apps — completely free for life, running 100% privately on your own computer. Zero subscriptions. Zero cloud audio uploads. Privacy is ensured.
            </p>

            {/* Download Actions */}
            <div className="pt-0.5 space-y-2">
              <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap sm:items-center gap-2.5">
                {/* Primary Windows CTA */}
                <a
                  href={AVA_RELEASES.windowsWeb.url}
                  download={AVA_RELEASES.windowsWeb.filename}
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoverReactive(true)}
                  onMouseLeave={() => setHoverReactive(false)}
                  style={{
                    backgroundImage: 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)',
                  }}
                  className={`group inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-[13px] sm:text-[13.5px] xl:text-[14.5px] font-medium text-white whitespace-nowrap shadow-[0_10px_32px_rgba(34,100,229,0.34)] border border-white/15 hover:brightness-110 active:brightness-95 transition-all ${focusRing}`}
                >
                  <WindowsIcon className="w-4 h-4 shrink-0" />
                  <span>
                    Download for Windows (<span className="whitespace-nowrap">Free — 14.8 MB</span>)
                  </span>
                  <Download className="w-3.5 h-3.5 shrink-0 opacity-85 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                </a>

                {/* macOS CTA */}
                {AVA_RELEASES.macOsLite.available ? (
                  <a
                    href={AVA_RELEASES.macOsLite.url}
                    download={AVA_RELEASES.macOsLite.filename}
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[13px] sm:text-[13.5px] xl:text-[14.5px] font-medium text-white whitespace-nowrap bg-[#0F1016] border border-white/15 hover:bg-white/[0.08] hover:border-white/25 transition-colors ${focusRing}`}
                  >
                    <AppleIcon className="w-4 h-4 shrink-0" />
                    <span>Download for macOS (Apple Silicon)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-expanded={macNoticeOpen}
                    onClick={() => setMacNoticeOpen((prev) => !prev)}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[13px] sm:text-[13.5px] xl:text-[14.5px] font-medium text-white/90 whitespace-nowrap bg-[#0F1016] border border-white/15 hover:bg-white/[0.06] hover:border-white/25 transition-colors ${focusRing}`}
                  >
                    <AppleIcon className="w-4 h-4 shrink-0 text-[#9AA3B8]" />
                    <span>Download for macOS (Apple Silicon)</span>
                  </button>
                )}
              </div>

              {/* Secondary Offline Link + macOS status note */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-5 gap-y-1">
                <a
                  href={AVA_RELEASES.windowsOffline.url}
                  download={AVA_RELEASES.windowsOffline.filename}
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13px] text-[#9AA3B8] hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60 transition-colors w-fit ${focusRing}`}
                >
                  <span>Prefer no setup download? Get the Full Offline Windows Installer (<span className="whitespace-nowrap">685 MB</span>)</span>
                </a>

                {!AVA_RELEASES.macOsLite.available && (
                  <span
                    className={`text-[12px] font-mono whitespace-nowrap transition-colors ${
                      macNoticeOpen ? 'text-white' : 'text-[#9AA3B8]'
                    }`}
                  >
                    macOS build coming next
                  </span>
                )}
              </div>

              {macNoticeOpen && !AVA_RELEASES.macOsLite.available && (
                <p
                  role="status"
                  className="text-[12px] font-mono text-[#9AA3B8] bg-[#0F1016] border border-white/10 rounded-lg px-3.5 py-2 max-w-[62ch]"
                >
                  Target installer: <span className="text-white">{AVA_RELEASES.macOsLite.filename}</span> — wired for the macOS arm64 artifact built by <span className="text-white">{AVA_RELEASES.workflowPath}</span>.
                </p>
              )}

              <p className="text-[11.5px] text-[#9AA3B8]/80 font-mono">
                Installs AVA &amp; downloads the local Parakeet AI model during setup · Windows 10/11{' '}
                <span className="whitespace-nowrap">(64-bit)</span>
              </p>
            </div>
          </div>

          {/* Right Column: 3 Trust & Value Pillars Card */}
          <div className="col-span-12 lg:col-span-5">
            <div className="rounded-2xl bg-[#0F1016]/90 backdrop-blur-md border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.45)] overflow-hidden">
              {/* Top utility status bar */}
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 sm:px-5 py-3 border-b border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#9AA3B8] whitespace-nowrap">
                  <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="text-white/90 font-medium">Local CPU Engine</span>
                  <span aria-hidden="true">·</span>
                  <span>Parakeet AI</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  ~270ms · {AVA_RELEASES.version}
                </span>
              </div>

              {/* 3 Pillars */}
              <ul className="divide-y divide-white/[0.08]">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <li key={pillar.id} className="p-3.5 sm:p-4 flex items-start gap-3">
                      <div
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${pillar.iconWrap}`}
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <h2 className="text-[14.5px] font-medium text-white leading-snug">
                          {pillar.title}
                        </h2>
                        <p className="text-[12.5px] sm:text-[13px] leading-[1.48] text-[#9AA3B8]">
                          {pillar.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Onboarding Strip (3 steps below CTA) */}
        <div
          aria-label="Quick start steps"
          className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-3 rounded-xl bg-[#0F1016] border border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10"
        >
          {ONBOARDING_STEPS.map((item) => (
            <div key={item.step} className="flex items-start gap-3 px-4 sm:px-5 py-3">
              <span className="font-mono text-[11px] text-[#7AA7FF] tracking-[0.12em] pt-0.5 shrink-0 tabular-nums">
                {item.step}
              </span>
              <p className="text-[13px] leading-[1.42] text-white/90">
                {item.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer & Voluntary Support Note */}
        <div className="mt-3.5 pt-3 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-mono text-[#9AA3B8]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Engineered by AGNAA FOUNDATION</span>
            <span aria-hidden="true">·</span>
            <span>100% Private Local AI</span>
            <span aria-hidden="true">·</span>
            <span>
              Voluntary UPI Support:{' '}
              <span className="text-white select-all">{AVA_RELEASES.upiId}</span>
            </span>
            <button
              type="button"
              onClick={handleCopyUpi}
              aria-label={`Copy UPI ID ${AVA_RELEASES.upiId}`}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[11px] text-white/90 hover:bg-white/[0.12] transition-colors ${focusRing}`}
            >
              {copiedUpi ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link href="/voice" className={`hover:text-white transition-colors ${focusRing}`}>
              Product details →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AvaHero;
