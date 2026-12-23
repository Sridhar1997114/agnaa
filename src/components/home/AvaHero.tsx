'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Download } from 'lucide-react';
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

export function AvaHero() {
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
    <section
      aria-labelledby="ava-hero-heading"
      className="relative bg-white text-[#0B0C10] border-b border-[#0F1126]/10"
    >
      {/* Barely-perceptible Apple studio falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 64% 58% at 50% 34%, rgba(34,100,229,0.035) 0%, rgba(107,37,214,0.022) 44%, rgba(255,255,255,0) 76%)',
        }}
      />

      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-10 pt-10 sm:pt-14 pb-10 sm:pb-12 flex flex-col items-center text-center">
        {/* Bold 3-triangle AVA Mark on ceramic-white prism tile */}
        <div
          onMouseEnter={() => setHoverReactive(true)}
          onMouseLeave={() => setHoverReactive(false)}
          className="w-[144px] h-[96px] sm:w-[164px] sm:h-[110px] rounded-[28px] bg-white border border-black/[0.07] shadow-[0_22px_56px_rgba(34,100,229,0.11),0_6px_18px_rgba(11,12,16,0.045)] flex items-center justify-center mb-6"
        >
          <AvaMark
            className="w-[110px] h-[55px] sm:w-[126px] sm:h-[63px]"
            reactive={hoverReactive}
            label="AVA — AGNAA VOICE AGENT mark"
          />
        </div>

        <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.22em] text-[#6E6E73] font-medium mb-3">
          AVA — AGNAA VOICE AGENT · {AVA_RELEASES.version}
        </p>

        <h1
          id="ava-hero-heading"
          className="text-[clamp(42px,6.2vw,76px)] font-semibold tracking-[-0.045em] leading-[0.98] text-[#0B0C10]"
        >
          Speak. Paste.{' '}
          <span className="bg-gradient-to-r from-[#2264E5] to-[#6B25D6] bg-clip-text text-transparent">
            Private.
          </span>
        </h1>

        <p className="mt-4 text-[17px] sm:text-[20px] font-normal tracking-[-0.015em] text-[#6E6E73] max-w-[38ch] leading-[1.45]">
          When your PC can do it, why pay online with compromised privacy?
        </p>

        {/* Primary Download CTAs */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <a
            href={AVA_RELEASES.windowsWeb.url}
            download={AVA_RELEASES.windowsWeb.filename}
            onMouseEnter={() => setHoverReactive(true)}
            onMouseLeave={() => setHoverReactive(false)}
            style={{
              backgroundImage: 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)',
            }}
            className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-[14.5px] font-medium text-white whitespace-nowrap shadow-[0_12px_30px_rgba(34,100,229,0.26)] hover:brightness-110 active:brightness-95 transition-all ${focusRing}`}
          >
            <WindowsIcon className="w-4 h-4 shrink-0" />
            <span>Download for Windows (Free — 14.8 MB)</span>
            <Download
              className="w-4 h-4 shrink-0 transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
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

        {/* Quiet secondary row */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[13px] text-[#6E6E73]">
          <a
            href={AVA_RELEASES.windowsOffline.url}
            download={AVA_RELEASES.windowsOffline.filename}
            className={`underline underline-offset-4 decoration-black/20 hover:text-[#0B0C10] hover:decoration-black/50 transition-colors ${focusRing}`}
          >
            Full Offline Installer (685 MB)
          </a>
          <span aria-hidden="true" className="text-black/15">
            ·
          </span>
          <Link
            href="/voice"
            className={`text-[#0B0C10] font-medium hover:text-[#2264E5] transition-colors ${focusRing}`}
          >
            Explore AVA →
          </Link>
          {!AVA_RELEASES.macOsLite.available && (
            <>
              <span aria-hidden="true" className="hidden sm:inline text-black/15">
                ·
              </span>
              <span className="font-mono text-[12px] w-full sm:w-auto text-center">macOS build coming next</span>
            </>
          )}
        </div>

        {macNoticeOpen && !AVA_RELEASES.macOsLite.available && (
          <p
            role="status"
            className="mt-2.5 text-[12px] font-mono text-[#6E6E73] bg-[#F5F5F7] border border-black/[0.08] rounded-xl px-4 py-2 max-w-[56ch]"
          >
            Target installer:{' '}
            <span className="text-[#0B0C10]">{AVA_RELEASES.macOsLite.filename}</span> — built via{' '}
            <span className="text-[#0B0C10]">{AVA_RELEASES.workflowPath}</span>.
          </p>
        )}

        {/* Whisper-quiet 3-item summary bar */}
        <div className="mt-8 w-full max-w-[920px] grid grid-cols-1 sm:grid-cols-3 rounded-2xl bg-[#F5F5F7] border border-black/[0.06] divide-y sm:divide-y-0 sm:divide-x divide-black/[0.06] text-left">
          <div className="px-5 py-3.5">
            <div className="text-[14px] font-semibold text-[#0B0C10]">Lifetime Free</div>
            <div className="text-[12.5px] text-[#6E6E73] mt-0.5">$0 / ₹0 forever. No account.</div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-[14px] font-semibold text-[#0B0C10]">
              Hold{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-black/[0.1] font-mono text-[11px] whitespace-nowrap">
                Ctrl + Win
              </kbd>
            </div>
            <div className="text-[12.5px] text-[#6E6E73] mt-0.5">
              WhatsApp, Gmail, Slack, Docs &amp; every app.
            </div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-[14px] font-semibold text-[#0B0C10]">0 bytes uploaded</div>
            <div className="text-[12.5px] text-[#6E6E73] mt-0.5">
              Runs locally on your PC. Privacy ensured.
            </div>
          </div>
        </div>

        {/* Tiny voluntary support line */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[11.5px] text-[#6E6E73]">
          <span>AGNAA FOUNDATION</span>
          <span aria-hidden="true">·</span>
          <span>Voluntary UPI:</span>
          <span className="text-[#0B0C10] select-all">{AVA_RELEASES.upiId}</span>
          <button
            type="button"
            onClick={handleCopyUpi}
            aria-label={`Copy UPI ID ${AVA_RELEASES.upiId}`}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5F5F7] border border-black/[0.08] text-[10.5px] text-[#0B0C10] hover:bg-[#EBEBF0] transition-colors ${focusRing}`}
          >
            {copiedUpi ? (
              <>
                <Check className="w-2.5 h-2.5 text-emerald-600" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

export default AvaHero;
