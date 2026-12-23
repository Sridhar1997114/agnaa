'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Download, ShieldCheck, Sparkles, Zap } from 'lucide-react';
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

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2264E5]';

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Lifetime Free',
    body: '$0 / ₹0 forever. No monthly subscription or word limits.',
    tint: 'text-[#2264E5] bg-[#2264E5]/8',
  },
  {
    icon: Zap,
    title: 'Fast Local AI',
    body: 'Rust + NVIDIA Parakeet AI. ~270ms latency, 25 languages, smart punctuation across every app.',
    tint: 'text-[#6B25D6] bg-[#6B25D6]/8',
  },
  {
    icon: ShieldCheck,
    title: '0 Bytes Uploaded',
    body: 'Runs strictly on your CPU. No cloud servers, no telemetry, no account login required.',
    tint: 'text-emerald-700 bg-emerald-600/8',
  },
] as const;

const APPS = ['WhatsApp', 'Gmail', 'Slack', 'Docs', 'Notion', 'Chrome', 'VS Code', 'Every app'];

export default function VoicePage() {
  const [copiedUpi, setCopiedUpi] = useState(false);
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
    <div className="bg-white text-[#0B0C10] min-h-screen pt-20 selection:bg-[#2264E5] selection:text-white">
      {/* 1. PURE WHITE APPLE-MINIMAL HERO */}
      <section className="relative max-w-[1160px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 sm:pb-24 text-center">
        <div className="flex flex-col items-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[11px] font-mono uppercase tracking-[0.16em] text-[#6E6E73]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            100% Private · Local AI · Zero Cloud
          </span>

          {/* Prominent 3-triangle AVA Mark in ceramic-white glass tile */}
          <div className="w-[152px] h-[106px] sm:w-[176px] sm:h-[122px] rounded-[30px] bg-white border border-black/[0.07] shadow-[0_24px_60px_rgba(34,100,229,0.12),0_6px_18px_rgba(11,12,16,0.05)] flex items-center justify-center">
            <AvaMark className="w-[118px] h-[59px] sm:w-[136px] sm:h-[68px]" label="AVA by AGNAA mark" />
          </div>

          <div className="space-y-3">
            <p className="text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.22em] text-[#6E6E73] font-medium">
              AVA — AGNAA VOICE AGENT · v2.0
            </p>
            <h1 className="text-[clamp(44px,6.8vw,84px)] font-semibold tracking-[-0.045em] leading-[0.98] text-[#0B0C10]">
              Speak. Paste.{' '}
              <span className="bg-gradient-to-r from-[#2264E5] to-[#6B25D6] bg-clip-text text-transparent">
                Private.
              </span>
            </h1>

            <p className="text-[18px] sm:text-[22px] font-normal tracking-[-0.015em] text-[#6E6E73] max-w-[34ch] mx-auto leading-[1.45]">
              When your PC can do it, why pay online with compromised privacy?
            </p>
          </div>

          {/* Primary Download CTAs */}
          <div className="flex flex-col items-center gap-3 pt-2 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <a
                href={AVA_RELEASES.windowsWeb.url}
                download={AVA_RELEASES.windowsWeb.filename}
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)',
                }}
                className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-[14.5px] font-medium text-white whitespace-nowrap shadow-[0_12px_30px_rgba(34,100,229,0.28)] hover:brightness-110 active:brightness-95 transition-all ${focusRing}`}
              >
                <WindowsIcon className="w-4 h-4 shrink-0" />
                <span>Download for Windows (Free — 14.8 MB)</span>
                <Download className="w-4 h-4 shrink-0 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </a>

              {AVA_RELEASES.macOsLite.available ? (
                <a
                  href={AVA_RELEASES.macOsLite.url}
                  download={AVA_RELEASES.macOsLite.filename}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-[14.5px] font-medium text-[#0B0C10] whitespace-nowrap bg-[#F5F5F7] hover:bg-[#EBEBF0] border border-black/[0.08] transition-colors ${focusRing}`}
                >
                  <AppleIcon className="w-4 h-4 shrink-0" />
                  <span>Download for macOS (Apple Silicon)</span>
                </a>
              ) : (
                <button
                  type="button"
                  aria-expanded={macNoticeOpen}
                  onClick={() => setMacNoticeOpen((prev) => !prev)}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-[14.5px] font-medium text-[#0B0C10] whitespace-nowrap bg-[#F5F5F7] hover:bg-[#EBEBF0] border border-black/[0.08] transition-colors ${focusRing}`}
                >
                  <AppleIcon className="w-4 h-4 shrink-0 text-[#6E6E73]" />
                  <span>Download for macOS (Apple Silicon)</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[13px] text-[#6E6E73]">
              <a
                href={AVA_RELEASES.windowsOffline.url}
                download={AVA_RELEASES.windowsOffline.filename}
                className={`underline underline-offset-4 decoration-black/20 hover:text-[#0B0C10] hover:decoration-black/50 transition-colors ${focusRing}`}
              >
                Full Offline Windows Installer (685 MB)
              </a>
              {!AVA_RELEASES.macOsLite.available && (
                <span className="font-mono text-[12px] text-[#6E6E73]">
                  macOS build coming next
                </span>
              )}
            </div>

            {macNoticeOpen && !AVA_RELEASES.macOsLite.available && (
              <p
                role="status"
                className="text-[12px] font-mono text-[#6E6E73] bg-[#F5F5F7] border border-black/[0.08] rounded-xl px-4 py-2 max-w-[56ch]"
              >
                Target installer: <span className="text-[#0B0C10]">{AVA_RELEASES.macOsLite.filename}</span> — built via <span className="text-[#0B0C10]">{AVA_RELEASES.workflowPath}</span>.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. FILM SHOWCASE (Remotion 1080p MP4 — 70%+ white) */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-20 sm:pb-28">
        <div className="rounded-[28px] overflow-hidden bg-white border border-black/[0.08] shadow-[0_28px_80px_rgba(11,12,16,0.08)]">
          <video
            src="/ava-release/04-ava-v2-apple-film.mp4"
            poster="/ava-release/01-ava-v2-apple-hero.png"
            autoPlay
            loop
            muted
            playsInline
            controls
            aria-label="AVA v2.0 product demo showing Ctrl + Win dictation running locally with zero bytes uploaded"
            className="w-full h-auto block aspect-video bg-white"
          />
        </div>
      </section>

      {/* 3. TWO CLEAN KEYNOTE FRAMES (Privacy + Ctrl + Win) */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-20 sm:pb-28 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <figure className="rounded-[24px] overflow-hidden bg-white border border-black/[0.08] shadow-[0_18px_50px_rgba(11,12,16,0.06)]">
            <img
              src="/ava-release/02-ava-v2-apple-privacy.png"
              alt="0 bytes uploaded — Your PC can do it. Why pay online?"
              className="w-full h-auto block aspect-video object-cover"
              loading="lazy"
            />
          </figure>
          <figure className="rounded-[24px] overflow-hidden bg-white border border-black/[0.08] shadow-[0_18px_50px_rgba(11,12,16,0.06)]">
            <img
              src="/ava-release/03-ava-v2-apple-shortcut.png"
              alt="Hold Ctrl + Win, speak, release — works across WhatsApp, Gmail, Slack, Docs, Notion, and everywhere"
              className="w-full h-auto block aspect-video object-cover"
              loading="lazy"
            />
          </figure>
        </div>

        {/* Universal platforms strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {APPS.map((app) => (
            <span
              key={app}
              className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[13px] text-[#0B0C10]/80"
            >
              {app}
            </span>
          ))}
        </div>
      </section>

      {/* 4. THREE QUIET VALUE PILLARS */}
      <section className="bg-[#F5F5F7] border-y border-black/[0.06] py-20 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white border border-black/[0.06] p-7 sm:p-8 space-y-3 shadow-[0_8px_30px_rgba(11,12,16,0.03)]"
                >
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${item.tint}`} aria-hidden="true">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
                    {item.title}
                  </h2>
                  <p className="text-[14.5px] leading-[1.6] text-[#6E6E73]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 3-Step Quick Start */}
          <div className="grid grid-cols-1 md:grid-cols-3 rounded-3xl bg-white border border-black/[0.06] divide-y md:divide-y-0 md:divide-x divide-black/[0.06] overflow-hidden">
            <div className="p-7 space-y-1.5">
              <span className="font-mono text-[11px] text-[#2264E5] tracking-[0.14em]">01</span>
              <p className="text-[16px] font-medium text-[#0B0C10]">Install AVA &amp; open once</p>
              <p className="text-[13.5px] text-[#6E6E73]">Choose 14.8 MB Web Setup or 685 MB Full Offline.</p>
            </div>
            <div className="p-7 space-y-1.5">
              <span className="font-mono text-[11px] text-[#2264E5] tracking-[0.14em]">02</span>
              <p className="text-[16px] font-medium text-[#0B0C10]">
                Hold{' '}
                <kbd className="px-2 py-0.5 rounded-md bg-[#F5F5F7] border border-black/[0.1] font-mono text-[12px] whitespace-nowrap">
                  Ctrl + Win
                </kbd>{' '}
                <span className="text-[13px] font-normal text-[#6E6E73]">(Windows)</span>
              </p>
              <p className="text-[13.5px] text-[#6E6E73]">
                Or{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#F5F5F7] border border-black/[0.08] font-mono text-[11.5px] text-[#0B0C10] whitespace-nowrap">
                  Ctrl + Space
                </kbd>{' '}
                on Mac (planned; note it conflicts with macOS Input Source switch if enabled).
              </p>
            </div>
            <div className="p-7 space-y-1.5">
              <span className="font-mono text-[11px] text-[#2264E5] tracking-[0.14em]">03</span>
              <p className="text-[16px] font-medium text-[#0B0C10]">Release to paste clean text</p>
              <p className="text-[13.5px] text-[#6E6E73]">Smart punctuation &amp; formatting in ~270ms locally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. QUIET SUPPORT FOOTER */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#6E6E73]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1.5 font-mono text-[12px]">
          <span>AVA — AGNAA VOICE AGENT · Engineered by AGNAA FOUNDATION</span>
          <span aria-hidden="true">·</span>
          <span>Voluntary UPI:</span>
          <span className="text-[#0B0C10] font-medium select-all">{AVA_RELEASES.upiId}</span>
          <button
            type="button"
            onClick={handleCopyUpi}
            aria-label={`Copy UPI ID ${AVA_RELEASES.upiId}`}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F5F7] border border-black/[0.08] text-[11px] text-[#0B0C10] hover:bg-[#EBEBF0] transition-colors ${focusRing}`}
          >
            {copiedUpi ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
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

        <Link
          href="/"
          className={`text-[13px] font-medium text-[#0B0C10] hover:text-[#2264E5] transition-colors ${focusRing}`}
        >
          ← Back to agnaa.in
        </Link>
      </section>
    </div>
  );
}
