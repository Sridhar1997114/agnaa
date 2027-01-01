'use client';

import React, { useState } from 'react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import {
  AGNAA_EMAIL,
  AGNAA_PHONE_DISPLAY,
  AGNAA_PHONE_TEL,
  AGNAA_WHATSAPP_URL,
} from '@/lib/schema';
import { PlotStudioFlow } from '@/components/inquiry/PlotStudioFlow';

export default function StartProjectPage() {
  const [waUrl, setWaUrl] = useState(AGNAA_WHATSAPP_URL);

  return (
    <div className="bg-white min-h-screen text-[#0B0C10] font-sans antialiased">
      {/* Compact, Warm, Trust-First Top Bar */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-8 sm:pt-11 pb-6 border-b border-black/[0.06]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[12px] text-[#6E6E73] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B0C10]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Direct with Ar. M. Sridhar Chauhan
              </span>
              <span aria-hidden="true">·</span>
              <span>SPA New Delhi</span>
              <span aria-hidden="true">·</span>
              <span>Usually replies within 2 hrs</span>
            </p>
            <h1 className="text-[clamp(30px,4vw,44px)] font-semibold tracking-[-0.035em] leading-[1.06]">
              Get a free cost &amp; layout check.
            </h1>
            <p className="text-[15px] text-[#6E6E73]">
              4 quick taps, 30 seconds — no sign-up, straight to WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-[13.5px] font-medium transition-colors shadow-[0_6px_18px_rgba(21,128,61,0.18)]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Main 4-Step Interactive Studio + Technical Details */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-8 sm:py-11">
        <PlotStudioFlow
          rulesHref="#plot-details"
          showDetailsSection
          onMetricsChange={(s) => setWaUrl(s.waUrl)}
        />
      </section>

      {/* Conversion Trust Row */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-14 border-t border-black/[0.06]">
        <div className="max-w-[520px] space-y-1.5 mb-8">
          <h2 className="text-[clamp(22px,2.6vw,30px)] font-semibold tracking-[-0.03em]">
            What happens after you message us.
          </h2>
          <p className="text-[14.5px] text-[#6E6E73]">
            Simple, pressure-free — you always speak directly with the principal architect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              n: '01',
              title: 'Send your plot summary',
              body: 'Share the WhatsApp note (or drop a Google Maps pin). Takes less than a minute.',
            },
            {
              n: '02',
              title: 'Free 15-minute review',
              body: 'Ar. Sridhar checks road width, GHMC setbacks, Vastu orientation, and realistic cost.',
            },
            {
              n: '03',
              title: 'Clear plan & open billing',
              body: 'If you move ahead: stage-by-stage payments after inspection and direct supplier invoices.',
            },
          ].map((item) => (
            <div key={item.n} className="rounded-2xl bg-[#F5F5F7]/70 p-6 space-y-2">
              <span className="text-[12px] font-mono text-[#1C1C72] font-semibold">{item.n}</span>
              <h3 className="text-[16.5px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#55575E]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet Credibility Strip */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-16 pt-8 border-t border-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#6E6E73]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-semibold text-[#0B0C10]">114+ Projects</span>
            <span>SPA New Delhi</span>
            <span>COA CA/2023/161405</span>
            <span>Financial District, Hyderabad</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={AGNAA_PHONE_TEL}
              className="inline-flex items-center gap-1.5 font-medium text-[#0B0C10] hover:text-[#1C1C72]"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{AGNAA_PHONE_DISPLAY}</span>
            </a>
            <a href={`mailto:${AGNAA_EMAIL}`} className="hover:text-[#0B0C10] hidden sm:inline">
              {AGNAA_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
