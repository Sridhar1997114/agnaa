'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, X } from 'lucide-react';
import { AvaMark } from '@/components/AvaMark';
import { AVA_RELEASES } from '@/data/avaReleases';

const DISMISS_KEY = 'agnaa_ava_spotlight_dismissed_v2';
const OPEN_EVENT = 'agnaa:open-ava-launch';

/**
 * Top-right header button ("New Launch · AVA") that re-opens the closable
 * AVA image card anytime, even after a visitor dismisses it.
 */
export function AvaLaunchButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#EBEBF0] border border-[#0F1126]/12 text-[#0B0C10] text-[10px] sm:text-[10.5px] font-mono font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2264E5]"
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundImage: 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)' }}
        aria-hidden="true"
      />
      <span className="hidden sm:inline">New Launch ·</span>
      <AvaMark className="w-[22px] h-[11px] shrink-0" label="" />
      <span>AVA</span>
    </button>
  );
}

export function AvaSpotlightCard() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, handleOpen);
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) !== '1') {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
    return () => window.removeEventListener(OPEN_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
  };

  if (!open) return null;

  return (
    <aside
      aria-label="AVA — AGNAA Voice Agent"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[min(328px,calc(100vw-32px))] rounded-2xl bg-white/95 backdrop-blur-md border border-[#0F1126]/12 shadow-[0_20px_56px_rgba(11,12,16,0.16),0_4px_14px_rgba(11,12,16,0.06)] overflow-hidden"
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close AVA promo"
        className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-[#F5F5F7] border border-black/10 text-[#0B0C10] flex items-center justify-center shadow-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2264E5]"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      <Link
        href="/voice"
        className="block border-b border-black/[0.06] bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2264E5]"
      >
        <img
          src="/ava-release/01-ava-v2-apple-hero.png"
          alt="AVA — AGNAA Voice Agent: Speak. Paste. Private."
          className="w-full h-auto block aspect-video object-cover"
        />
      </Link>

      <div className="px-4 py-3 flex items-center justify-between gap-2.5">
        <div className="min-w-0">
          <div className="text-[12.5px] font-semibold text-[#0B0C10] leading-tight truncate">
            AVA — Voice Agent
          </div>
          <div className="text-[11px] text-[#6E6E73] leading-tight mt-0.5 truncate">
            Free · Local AI · Ctrl + Win
          </div>
        </div>

        <a
          href={AVA_RELEASES.windowsWeb.url}
          download={AVA_RELEASES.windowsWeb.filename}
          style={{
            backgroundImage: 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)',
          }}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-medium text-white whitespace-nowrap hover:brightness-110 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2264E5]"
        >
          <Download className="w-3 h-3" aria-hidden="true" />
          <span>Windows</span>
        </a>
      </div>
    </aside>
  );
}

export default AvaSpotlightCard;
