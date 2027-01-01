import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { LOCAL_AREA_PAGES, SERVICE_LANDING_PAGES } from '@/data/seoLandingPages';

export const metadata: Metadata = {
  title: 'Hyderabad Architects by Area & Service | AGNAA Design Studio',
  description:
    'Explore AGNAA architectural planning guides across Financial District, Gachibowli, Kokapet, Tellapur, Jubilee Hills, Mokila, and Vikarabad — homes, hospitals, interiors, and GHMC approvals.',
  alternates: {
    canonical: 'https://agnaa.in/architects',
  },
  openGraph: {
    title: 'Hyderabad Architects by Area & Service | AGNAA Design Studio',
    description:
      'Local architecture, interiors, hospital design, and approval guidance across Hyderabad and Telangana.',
    url: 'https://agnaa.in/architects',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA Hyderabad Areas & Services' }],
  },
};

export default function ArchitectsHubPage() {
  return (
    <div className="bg-white min-h-screen text-[#0B0C10] font-sans antialiased">
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 border-b border-black/[0.06] space-y-5">
        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
          Hyderabad &amp; Telangana · Areas &amp; Services
        </p>
        <h1 className="text-[clamp(38px,5.2vw,68px)] font-semibold tracking-[-0.04em] leading-[0.98] max-w-[18ch]">
          Local architecture guidance for your plot.
        </h1>
        <p className="text-[16px] leading-[1.68] text-[#55575E] max-w-[58ch]">
          Every neighbourhood across Hyderabad and Telangana has different soil, road widths, sun exposure, and approval rules. Explore practical local guides prepared by Ar. M. Sridhar Chauhan (SPA New Delhi · COA CA/2023/161405).
        </p>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-8 border-b border-black/[0.06]">
        <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.03em]">
          Neighbourhoods &amp; Districts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOCAL_AREA_PAGES.map((area) => (
            <Link
              key={area.slug}
              href={`/architects/${area.slug}`}
              className="group rounded-3xl bg-[#F5F5F7] border border-black/[0.06] hover:border-black/[0.18] p-7 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#1C1C72]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {area.eyebrow}
                </span>
                <h3 className="text-[21px] font-semibold tracking-[-0.02em] group-hover:text-[#1C1C72] transition-colors">
                  {area.name}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#55575E] line-clamp-3">
                  {area.directAnswer}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1C1C72]">
                <span>Open local guide</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-8">
        <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.03em]">
          Core Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_LANDING_PAGES.map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}`}
              className="group rounded-3xl bg-white border border-black/[0.08] hover:border-black/[0.22] p-8 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-2.5">
                <p className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
                  {svc.eyebrow}
                </p>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] group-hover:text-[#1C1C72] transition-colors">
                  {svc.name}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[#55575E]">{svc.directAnswer}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1C1C72]">
                <span>Explore service</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
