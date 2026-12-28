'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  Info,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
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
    title: 'Lifetime Free — Zero Subscriptions',
    body: '₹0 / $0 forever. No monthly fees, no per-minute caps, no account sign-up wall. Backed purely by optional community support.',
    tint: 'text-[#2264E5] bg-[#2264E5]/8',
  },
  {
    icon: Zap,
    title: 'Equally or More Competent Than Paid Apps',
    body: 'Built natively in pure Rust + NVIDIA Parakeet TDT v3 (~270ms latency, 25 languages, smart punctuation, removes filler words, formats numbered & bullet lists cleanly). Works in Word, Chrome, Gmail, WhatsApp, Slack, Notion, VS Code & any text box.',
    tint: 'text-[#6B25D6] bg-[#6B25D6]/8',
  },
  {
    icon: ShieldCheck,
    title: '100% Private — Privacy Is Ensured',
    body: 'Your microphone audio is processed completely on your own CPU — zero servers, zero cloud transcripts, zero third-party APIs. Works even with Wi-Fi turned off after install.',
    tint: 'text-emerald-700 bg-emerald-600/8',
  },
] as const;

const VOICE_STATES = [
  {
    src: '/ava-brand/ava_logo.svg',
    label: 'Ready',
    caption: 'Quiet in the tray',
  },
  {
    src: '/ava-brand/ava_recording.svg',
    label: 'Listening',
    caption: 'Local mic capture',
  },
  {
    src: '/ava-brand/ava_processing.svg',
    label: 'Processing',
    caption: 'Rust AI · ~270ms',
  },
] as const;

const COMPARISON_ROWS = [
  {
    feature: 'Price',
    ava: 'Lifetime Free ($0 / ₹0)',
    paid: 'Monthly subscription ($10–$15/mo)',
  },
  {
    feature: 'Audio Privacy',
    ava: '100% On-Device (Never leaves PC)',
    paid: 'Uploaded to cloud servers',
  },
  {
    feature: 'Internet Needed',
    ava: 'Works 100% Offline',
    paid: 'Stops working without internet',
  },
  {
    feature: 'Account / Login',
    ava: 'None required',
    paid: 'Mandatory sign-in',
  },
  {
    feature: 'Speed & Tech',
    ava: 'Pure Rust + Local Parakeet AI (~270ms)',
    paid: 'Cloud round-trip latency',
  },
  {
    feature: 'Extra Features Free',
    ava: 'Voice-to-Text (Ctrl + Win), Hands-Free Live Typing (Ctrl + Shift + Space), Offline Read-Aloud (Ctrl + Space), Local .md Journals & Word/Time-Saved Stats',
    paid: 'Often paywalled or unavailable',
  },
] as const;

const APPS = [
  'Word',
  'Chrome',
  'Gmail',
  'WhatsApp',
  'Slack',
  'Docs',
  'Notion',
  'VS Code',
  'Any text box',
];

export default function VoicePage() {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedHash, setCopiedHash] = useState<'web' | 'offline' | null>(null);
  const [shaOpen, setShaOpen] = useState(false);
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

  const handleCopyHash = async (which: 'web' | 'offline', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedHash(which);
      window.setTimeout(() => setCopiedHash(null), 1800);
    } catch {
      setCopiedHash(null);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#0A0C10] selection:bg-[#2264E5] selection:text-white"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", sans-serif',
        backgroundImage:
          'radial-gradient(640px circle at 12% 4%, rgba(34, 100, 229, 0.06), transparent 65%), radial-gradient(560px circle at 88% 14%, rgba(107, 37, 214, 0.05), transparent 65%)',
      }}
    >
      {/* 1. OPENING HERO (70%+ pure white, ava_voice_demo.html light palette) */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 sm:pb-22 text-center">
        <div className="flex flex-col items-center space-y-6">
          <span className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#F8F9FC] border border-[#0A0C10]/10 text-[9.5px] sm:text-[11px] font-mono uppercase tracking-[0.09em] sm:tracking-[0.16em] text-[#5A6375] whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
            100% Private · Local Rust AI · Lifetime Free
          </span>

          {/* Prominent 3-triangle AVA brand logo from D:\OPEN AI WHISPER\AVA Logo\final\ava_logo.svg */}
          <div className="w-[144px] h-[104px] sm:w-[168px] sm:h-[118px] rounded-[28px] bg-white border border-[#0A0C10]/[0.08] shadow-[0_24px_60px_rgba(34,100,229,0.12),0_6px_18px_rgba(10,12,16,0.04)] flex items-center justify-center">
            <img
              src="/ava-brand/ava_logo.svg"
              alt="AVA — AGNAA Voice Agent logo"
              className="w-[108px] h-[108px] sm:w-[124px] sm:h-[124px]"
            />
          </div>

          <div className="space-y-3.5">
            <p className="text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.2em] text-[#5A6375] font-medium">
              AVA — AGNAA™ Voice Agent · {AVA_RELEASES.version}
            </p>
            <h1 className="text-[clamp(38px,6vw,74px)] font-semibold tracking-[-0.04em] leading-[1.01] text-[#0A0C10] max-w-[17ch] mx-auto">
              Speak Naturally. Type 3× Faster.{' '}
              <span className="bg-gradient-to-r from-[#2264E5] to-[#6B25D6] bg-clip-text text-transparent">
                Free for Life.
              </span>
            </h1>

            <p className="text-[16px] sm:text-[19px] font-normal tracking-[-0.01em] text-[#5A6375] max-w-[54ch] mx-auto leading-[1.55]">
              AVA delivers the speed, smart formatting, and accuracy of expensive paid voice dictation apps — completely lifetime free, running 100% locally on your own computer. Zero cloud audio uploads. Privacy is ensured.
            </p>
          </div>

          {/* Primary Download CTA Group */}
          <div className="flex flex-col items-center gap-3.5 pt-2 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <a
                href={AVA_RELEASES.windowsWeb.url}
                download={AVA_RELEASES.windowsWeb.filename}
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)',
                }}
                className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-3.5 rounded-full text-[13px] sm:text-[14.5px] font-semibold text-white text-center leading-snug sm:whitespace-nowrap shadow-[0_12px_30px_rgba(34,100,229,0.28)] hover:brightness-110 active:brightness-95 transition-all ${focusRing}`}
              >
                <WindowsIcon className="w-4 h-4 shrink-0" />
                <span>Download AVA for Windows — Lifetime Free (14.8 MB)</span>
                <Download
                  className="w-4 h-4 shrink-0 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {AVA_RELEASES.macOsLite.available ? (
                <a
                  href={AVA_RELEASES.macOsLite.url}
                  download={AVA_RELEASES.macOsLite.filename}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-[14.5px] font-medium text-[#0A0C10] whitespace-nowrap bg-[#F8F9FC] hover:bg-[#EFF2F8] border border-[#0A0C10]/12 transition-colors ${focusRing}`}
                >
                  <AppleIcon className="w-4 h-4 shrink-0" />
                  <span>Download for macOS (17.2 MB)</span>
                </a>
              ) : (
                <button
                  type="button"
                  aria-expanded={macNoticeOpen}
                  onClick={() => setMacNoticeOpen((prev) => !prev)}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-[14.5px] font-medium text-[#0A0C10] whitespace-nowrap bg-[#F8F9FC] hover:bg-[#EFF2F8] border border-[#0A0C10]/12 transition-colors ${focusRing}`}
                >
                  <AppleIcon className="w-4 h-4 shrink-0 text-[#5A6375]" />
                  <span>Download for macOS (.dmg)</span>
                </button>
              )}
            </div>

            {/* Secondary offline installer + macOS note + SHA-256 verification toggle */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-[#5A6375]">
              <a
                href={AVA_RELEASES.windowsOffline.url}
                download={AVA_RELEASES.windowsOffline.filename}
                className={`underline underline-offset-4 decoration-[#0A0C10]/20 hover:text-[#0A0C10] hover:decoration-[#0A0C10]/50 transition-colors ${focusRing}`}
              >
                Want zero internet during setup? Download Full Offline Installer (685 MB)
              </a>
              <span className="text-[#0A0C10]/20 hidden sm:inline" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                aria-expanded={shaOpen}
                onClick={() => setShaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 font-mono text-[11.5px] text-[#5A6375] hover:text-[#0A0C10] transition-colors ${focusRing}`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#2264E5]" aria-hidden="true" />
                <span>SHA-256 Checksums</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${shaOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {!AVA_RELEASES.macOsLite.available ? (
                <span className="font-mono text-[11.5px] text-[#5A6375]">
                  · Apple Silicon .dmg — Releasing Next
                </span>
              ) : (
                <span className="font-mono text-[11.5px] text-[#5A6375]">
                  · macOS: Apple Silicon · ⌥ Option + ⌘ Command
                </span>
              )}
            </div>

            {/* Collapsible SHA-256 verification panel */}
            {shaOpen && (
              <div
                role="region"
                aria-label="SHA-256 Installer Verification Checksums"
                className="w-full max-w-[680px] rounded-2xl bg-[#F8F9FC] border border-[#0A0C10]/10 p-4 sm:p-5 text-left space-y-3"
              >
                <p className="text-[11.5px] font-mono uppercase tracking-[0.12em] text-[#5A6375]">
                  SHA-256 Verification
                </p>
                {[
                  { key: 'web' as const, asset: AVA_RELEASES.windowsWeb },
                  { key: 'offline' as const, asset: AVA_RELEASES.windowsOffline },
                ].map(({ key, asset }) => (
                  <div
                    key={key}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#0A0C10]/[0.07] first:pt-0 first:border-t-0"
                  >
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-semibold text-[#0A0C10]">
                        {asset.filename}{' '}
                        <span className="font-normal text-[#5A6375]">({asset.sizeLabel})</span>
                      </div>
                      <code className="block text-[10.5px] font-mono text-[#5A6375] break-all mt-0.5 select-all">
                        {asset.sha256}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyHash(key, asset.sha256)}
                      className={`shrink-0 self-start sm:self-center inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#0A0C10]/12 text-[11px] font-medium text-[#0A0C10] hover:bg-[#EFF2F8] transition-colors ${focusRing}`}
                    >
                      {copiedHash === key ? (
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
                ))}
              </div>
            )}

            {macNoticeOpen && !AVA_RELEASES.macOsLite.available && (
              <p
                role="status"
                className="text-[12px] font-mono text-[#5A6375] bg-[#F8F9FC] border border-[#0A0C10]/10 rounded-xl px-4 py-2 max-w-[56ch]"
              >
                Apple Silicon .dmg — Releasing Next · Target:{' '}
                <span className="text-[#0A0C10]">{AVA_RELEASES.macOsLite.filename}</span> via{' '}
                <span className="text-[#0A0C10]">{AVA_RELEASES.workflowPath}</span>.
              </p>
            )}

            {/* Honest Windows SmartScreen Tip */}
            <p className="inline-flex items-start sm:items-center gap-2 text-left sm:text-center text-[12px] leading-[1.5] text-[#5A6375] bg-[#F8F9FC] border border-[#0A0C10]/[0.08] rounded-2xl px-4 py-2.5 max-w-[68ch] mt-1">
              <Info className="w-3.5 h-3.5 text-[#2264E5] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#0A0C10]">First-run Note:</strong> On
                Windows, if SmartScreen prompts while Store verification completes, click &ldquo;More
                info&rdquo; → &ldquo;Run anyway&rdquo;. On macOS, open the .dmg, drag AVA to
                Applications, then right-click → &ldquo;Open&rdquo; and allow Microphone &amp;
                Accessibility. Runs 100% offline with zero telemetry.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. FILM SHOWCASE + REAL LIVE VOICE STATES */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-20 sm:pb-24 space-y-8">
        <div className="rounded-[28px] overflow-hidden bg-white border border-[#0A0C10]/[0.08] shadow-[0_28px_80px_rgba(10,12,16,0.08)]">
          <video
            src="/ava-release/05-ava-v2-win-mac-film.mp4"
            poster="/ava-release/05-ava-v2-win-mac-shortcut.png"
            autoPlay
            loop
            muted
            playsInline
            controls
            aria-label="AVA v2.0 product demo showing Windows Ctrl + Win and macOS Option + Command dictation running locally"
            className="w-full h-auto block aspect-video bg-white"
          />
        </div>

        {/* 3 Real Status Marks (ava_logo.svg, ava_recording.svg, ava_processing.svg) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {VOICE_STATES.map((st) => (
            <div
              key={st.label}
              className="rounded-2xl bg-[#F8F9FC] border border-[#0A0C10]/[0.08] px-5 py-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-[#0A0C10]/[0.08] flex items-center justify-center shrink-0">
                <img src={st.src} alt={`AVA ${st.label} state mark`} className="w-10 h-10" />
              </div>
              <div className="min-w-0">
                <div className="text-[14.5px] font-semibold text-[#0A0C10]">{st.label}</div>
                <div className="text-[12.5px] text-[#5A6375]">{st.caption}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Two Apple keynote frames */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-2">
          <figure className="rounded-[24px] overflow-hidden bg-white border border-[#0A0C10]/[0.08] shadow-[0_18px_50px_rgba(10,12,16,0.05)]">
            <img
              src="/ava-release/02-ava-v2-apple-privacy.png"
              alt="0 bytes uploaded — Your PC can do it. Why pay online?"
              className="w-full h-auto block aspect-video object-cover"
              loading="lazy"
            />
          </figure>
          <figure className="rounded-[24px] overflow-hidden bg-white border border-[#0A0C10]/[0.08] shadow-[0_18px_50px_rgba(10,12,16,0.05)]">
            <img
              src="/ava-release/05-ava-v2-win-mac-shortcut.png"
              alt="Windows Ctrl + Win and macOS Option + Command — works across WhatsApp, Gmail, Slack, Word, Docs, Notion, VS Code, and everywhere"
              className="w-full h-auto block aspect-video object-cover"
              loading="lazy"
            />
          </figure>
        </div>

        {/* Universal platforms strip (no Revit/AutoCAD) */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {APPS.map((app) => (
            <span
              key={app}
              className="px-3.5 py-1.5 rounded-full bg-[#EFF2F8] border border-[#0A0C10]/[0.06] text-[13px] text-[#0A0C10]/85"
            >
              {app}
            </span>
          ))}
        </div>
      </section>

      {/* 3. CORE VALUE PROPOSITION CARDS (3 PILLARS) */}
      <section className="bg-[#F8F9FC] border-y border-[#0A0C10]/[0.08] py-20 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5A6375]">
              Why AVA
            </p>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0A0C10]">
              Built for speed, privacy, and zero rent.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white border border-[#0A0C10]/[0.08] p-7 sm:p-8 space-y-3.5 shadow-[0_8px_30px_rgba(10,12,16,0.03)]"
                >
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center ${item.tint}`}
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[18.5px] font-semibold tracking-[-0.02em] leading-[1.25] text-[#0A0C10]">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#5A6375]">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. QUICK COMPARISON TABLE */}
      <section className="max-w-[1040px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
        <div className="text-center space-y-2">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5A6375]">
            Compare
          </p>
          <h2 className="text-[clamp(28px,3.6vw,44px)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0A0C10]">
            AVA by AGNAA™ vs Cloud Dictation Apps
          </h2>
        </div>

        <div className="rounded-3xl border border-[#0A0C10]/10 overflow-hidden bg-white shadow-[0_12px_40px_rgba(10,12,16,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#F8F9FC] border-b border-[#0A0C10]/10 text-[12px] font-mono uppercase tracking-[0.1em]">
                  <th className="py-4 px-6 font-medium text-[#5A6375] w-[24%]">Feature</th>
                  <th className="py-4 px-6 font-semibold text-[#2264E5] w-[42%]">
                    AVA by AGNAA™
                  </th>
                  <th className="py-4 px-6 font-medium text-[#5A6375] w-[34%]">
                    Typical Paid Cloud Apps
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0A0C10]/[0.07] text-[14px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <td className="py-4 px-6 font-semibold text-[#0A0C10]">{row.feature}</td>
                    <td className="py-4 px-6 text-[#0A0C10] font-medium bg-[#2264E5]/[0.025]">
                      <span className="inline-flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-[#2264E5] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{row.ava}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-[#5A6375]">{row.paid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS (3 CRISP STEPS) */}
      <section className="bg-[#F8F9FC] border-y border-[#0A0C10]/[0.08] py-20 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5A6375]">
              How It Works
            </p>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0A0C10]">
              Three steps. Zero setup friction.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 rounded-3xl bg-white border border-[#0A0C10]/[0.08] divide-y md:divide-y-0 md:divide-x divide-[#0A0C10]/[0.08] overflow-hidden shadow-[0_8px_30px_rgba(10,12,16,0.03)]">
            <div className="p-7 sm:p-8 space-y-2">
              <span className="font-mono text-[11px] font-semibold text-[#2264E5] tracking-[0.14em]">
                01
              </span>
              <h3 className="text-[17px] font-semibold text-[#0A0C10]">Install Once</h3>
              <p className="text-[14px] leading-[1.6] text-[#5A6375]">
                Run <code className="text-[12.5px] font-mono text-[#0A0C10]">AVA-Web-Setup.exe</code>{' '}
                (14.8 MB). Everything sets up cleanly in one click.
              </p>
            </div>
            <div className="p-7 sm:p-8 space-y-2">
              <span className="font-mono text-[11px] font-semibold text-[#2264E5] tracking-[0.14em]">
                02
              </span>
              <h3 className="text-[17px] font-semibold text-[#0A0C10]">Hold Shortcut Anywhere</h3>
              <p className="text-[14px] leading-[1.6] text-[#5A6375]">
                Hold{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#EFF2F8] border border-[#0A0C10]/10 font-mono text-[11.5px] text-[#0A0C10] whitespace-nowrap">
                  Ctrl + Win
                </kbd>{' '}
                on Windows or{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#EFF2F8] border border-[#0A0C10]/10 font-mono text-[11.5px] text-[#0A0C10] whitespace-nowrap">
                  ⌥ Option + ⌘ Command
                </kbd>{' '}
                on Mac. On Windows, also use{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#EFF2F8] border border-[#0A0C10]/10 font-mono text-[11.5px] text-[#0A0C10] whitespace-nowrap">
                  Ctrl + Shift + Space
                </kbd>{' '}
                (hands-free) or{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#EFF2F8] border border-[#0A0C10]/10 font-mono text-[11.5px] text-[#0A0C10] whitespace-nowrap">
                  Ctrl + Space
                </kbd>{' '}
                (read aloud).
              </p>
            </div>
            <div className="p-7 sm:p-8 space-y-2">
              <span className="font-mono text-[11px] font-semibold text-[#2264E5] tracking-[0.14em]">
                03
              </span>
              <h3 className="text-[17px] font-semibold text-[#0A0C10]">Speak &amp; Release</h3>
              <p className="text-[14px] leading-[1.6] text-[#5A6375]">
                Clean, punctuated text pastes straight at your cursor in milliseconds — works
                completely offline after setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OPTIONAL SUPPORT CARD (agnaa_upi_qr.png) & FOOTER NOTE */}
      <section className="max-w-[960px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
        <div className="rounded-3xl bg-[#F8F9FC] border border-[#0A0C10]/10 p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="w-[220px] sm:w-[244px] rounded-2xl overflow-hidden border border-[#0A0C10]/10 shadow-[0_14px_38px_rgba(10,12,16,0.12)] bg-[#08090C]">
              <img
                src="/ava-brand/agnaa_upi_qr.png"
                alt="Voluntary UPI QR code for AGNAA Foundation — 8826214348@ybl"
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-4 text-center md:text-left">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5A6375]">
              Voluntary Community Support
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0A0C10]">
              Support AGNAA Foundation
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#5A6375] max-w-[46ch] mx-auto md:mx-0">
              AVA is lifetime free &amp; ad-free. If it saves you hours every week, consider
              supporting AGNAA FOUNDATION via UPI.
            </p>

            <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <span className="px-4 py-2 rounded-full bg-white border border-[#0A0C10]/12 font-mono text-[13px] font-semibold text-[#0A0C10] select-all">
                {AVA_RELEASES.upiId}
              </span>
              <button
                type="button"
                onClick={handleCopyUpi}
                aria-label={`Copy UPI ID ${AVA_RELEASES.upiId}`}
                style={{
                  backgroundImage: copiedUpi
                    ? undefined
                    : 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)',
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium transition-all ${focusRing} ${
                  copiedUpi
                    ? 'bg-emerald-600 text-white'
                    : 'text-white hover:brightness-110'
                }`}
              >
                {copiedUpi ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied UPI</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy UPI</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#0A0C10]/[0.08] text-[12.5px] text-[#5A6375]">
          <p className="text-center sm:text-left font-mono text-[11.5px]">
            Designed by AGNAA FOUNDATION · Agnaa Design Studio · 100% Private Local AI · agnaa.in
          </p>
          <Link
            href="/"
            className={`text-[13px] font-medium text-[#0A0C10] hover:text-[#2264E5] transition-colors whitespace-nowrap ${focusRing}`}
          >
            ← Back to agnaa.in
          </Link>
        </div>
      </section>
    </div>
  );
}
