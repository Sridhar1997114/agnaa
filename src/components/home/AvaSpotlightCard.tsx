'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, X } from 'lucide-react';
import { AvaMark } from '@/components/AvaMark';
import { AVA_RELEASES } from '@/data/avaReleases';

const DISMISS_KEY = 'agnaa_ava_spotlight_dismissed_v2';
export const OPEN_AVA_EVENT = 'agnaa:open-ava-launch';

/**
 * Top-right header pill ("New Launch · AVA") that re-opens the closable
 * AVA card on the homepage, or navigates directly to /voice on sub-pages.
 */
export function AvaLaunchButton({ onHome = true }: { onHome?: boolean }) {
  const cls =
    'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] border border-black/[0.08] text-[#0B0C10] text-[10.5px] font-medium tracking-[-0.005em] whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2264E5]';

  const inner = (
    <>
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundImage: 'linear-gradient(135deg, #2264E5 0%, #6B25D6 100%)' }}
        aria-hidden="true"
      />
      <span className="hidden sm:inline text-[#6E6E73]">New Launch</span>
      <AvaMark className="w-[20px] h-[10px] shrink-0" label="" />
      <span className="font-semibold">AVA</span>
    </>
  );

  if (!onHome) {
    return (
      <Link href="/voice" className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_AVA_EVENT))}
      className={cls}
    >
      {inner}
    </button>
  );
}

export function AvaSpotlightCard() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener(OPEN_AVA_EVENT, handleOpen);
    try {
      const dismissed = window.sessionStorage.getItem(DISMISS_KEY) === '1';
      // Start open on desktop/tablet; stay neatly collapsed behind the top-right
      // New Launch · AVA pill on narrow phones so architecture owns the screen.
      if (!dismissed && window.innerWidth >= 768) {
        setOpen(true);
      }
    } catch {
      if (window.innerWidth >= 768) setOpen(true);
    }
    return () => window.removeEventListener(OPEN_AVA_EVENT, handleOpen);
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
      className="fixed bottom-4 left-4 sm:bottom-5 sm:left-6 z-50 w-[min(264px,calc(100vw-32px))] rounded-2xl bg-white/95 backdrop-blur-xl border border-black/[0.1] shadow-[0_24px_64px_rgba(11,12,16,0.14),0_4px_16px_rgba(11,12,16,0.06)] overflow-hidden"
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close AVA promo"
        className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-white/92 hover:bg-[#F5F5F7] border border-black/10 text-[#0B0C10] flex items-center justify-center shadow-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2264E5]"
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
