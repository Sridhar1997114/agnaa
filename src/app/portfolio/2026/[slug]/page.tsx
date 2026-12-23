import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Download, MessageCircle } from 'lucide-react';
import {
  PORTFOLIO_2026_PROJECTS,
  PORTFOLIO_2026_PDF_URL,
  PORTFOLIO_2026_PDF_SIZE,
} from '@/data/portfolio2026';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PORTFOLIO_2026_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_2026_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: '2026 Selected Works | AGNAA' };
  return {
    title: `${project.title} — 2026 Selected Works | AGNAA`,
    description: project.scope,
    alternates: { canonical: `https://agnaa.in/portfolio/2026/${project.slug}` },
    openGraph: {
      title: `${project.title} | AGNAA 2026`,
      description: project.scope,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function Portfolio2026ProjectPage({ params }: Params) {
  const { slug } = await params;
  const idx = PORTFOLIO_2026_PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PORTFOLIO_2026_PROJECTS[idx];
  const prev =
    PORTFOLIO_2026_PROJECTS[
      (idx - 1 + PORTFOLIO_2026_PROJECTS.length) % PORTFOLIO_2026_PROJECTS.length
    ];
  const next = PORTFOLIO_2026_PROJECTS[(idx + 1) % PORTFOLIO_2026_PROJECTS.length];

  const whatsappUrl = `https://wa.me/918826214348?text=${encodeURIComponent(
    `Hi Ar. Sridhar, I was reviewing "${project.title}" in the 2026 Selected Works portfolio on agnaa.in and would like to discuss a commission.`
  )}`;

  return (
    <div className="min-h-screen bg-white text-[#0F1126] font-sans antialiased pb-24">
      <header className="sticky top-0 z-40 border-b border-[#0F1126]/10 bg-white/95 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-14 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em]">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/portfolio/2026"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0F1126] hover:text-[#1C1C72] transition-colors shrink-0"
            >
              <ArrowLeft size={14} />
              <span>2026 Portfolio</span>
            </Link>
            <span className="text-[#0F1126]/20">/</span>
            <span className="text-[#1C1C72] font-bold shrink-0">
              {String(project.order).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline text-[#5C6070] truncate">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PORTFOLIO_2026_PDF_URL}
              download="AGNAA_2026_Selected_Works_Portfolio.pdf"
              className="hidden md:inline-flex items-center gap-1.5 text-[#5C6070] hover:text-[#0F1126] transition-colors"
            >
              <Download size={13} />
              <span>PDF ({PORTFOLIO_2026_PDF_SIZE})</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-[#0F1126] hover:bg-[#1C1C72] text-white transition-colors"
            >
              Inquire
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-14 sm:pt-20 space-y-16">
        {/* Title & Verified Facts */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[#5C6070]">
              <span className="text-[#1C1C72] font-bold">
                {String(project.order).padStart(2, '0')}
              </span>
              <span>&bull;</span>
              <span>{project.status}</span>
              <span>&middot;</span>
              <span>{project.location}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-[#0F1126] leading-[1.06]">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[#5C6070] max-w-2xl leading-relaxed">
              {project.scope}
            </p>
          </div>

          <dl className="lg:col-span-4 border-t border-[#0F1126]/15 divide-y divide-[#0F1126]/10 text-xs">
            {project.facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-4 py-3">
                <dt className="font-mono uppercase tracking-[0.14em] text-[#8A8E9E] text-[10px]">
                  {fact.label}
                </dt>
                <dd className="font-semibold text-[#0F1126] text-right">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Native-Aspect WebP Plate Gallery */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {project.plates.map((plate, i) => {
            const isLead = i === 0;
            const isTallOrSquareLead = isLead && (plate.aspect === 'square' || plate.aspect === 'portrait');
            return (
              <figure
                key={plate.src}
                className={`space-y-3 ${isLead ? 'md:col-span-2' : ''} ${
                  isTallOrSquareLead ? 'max-w-[740px] mx-auto w-full' : ''
                }`}
              >
                <div className="w-full overflow-hidden bg-[#F6F5F1] border border-[#0F1126]/8">
                  <img
                    src={plate.src}
                    alt={plate.caption}
                    decoding="async"
                    className={`w-full block ${
                      plate.aspect === 'square'
                        ? 'aspect-square object-cover'
                        : plate.aspect === 'portrait'
                        ? 'aspect-[3/4] max-h-[680px] object-cover'
                        : 'aspect-[16/10] object-cover'
                    }`}
                  />
                </div>
                <figcaption className="flex items-baseline gap-4 text-[11px] font-mono text-[#5C6070]">
                  <span className="text-[#1C1C72] font-bold shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-sans text-xs text-[#5C6070]">
                    {plate.caption}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </section>

        {/* Notes & Privacy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#0F1126]/12 pt-12">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8A8E9E]">
              Project Notes
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">
              Key Highlights
            </h2>
            <p className="text-xs text-[#8A8E9E] leading-relaxed pt-2 max-w-xs">
              Client names, exact site addresses, and commercial details are withheld in this general folio for privacy. Detailed drawings are shared privately on request.
            </p>
          </div>

          <ul className="lg:col-span-8 border-t border-[#0F1126]/12 divide-y divide-[#0F1126]/10">
            {project.highlights.map((item) => (
              <li key={item} className="py-4 text-sm sm:text-base text-[#0F1126]">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Actions & Previous / Next within 2026 Portfolio */}
        <section className="border-t border-[#0F1126]/12 pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            <a
              href={PORTFOLIO_2026_PDF_URL}
              download="AGNAA_2026_Selected_Works_Portfolio.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F1126]/15 hover:border-[#1C1C72] text-xs font-semibold transition-colors"
            >
              <Download size={14} className="text-[#1C1C72]" />
              <span>Download Full 2026 PDF ({PORTFOLIO_2026_PDF_SIZE})</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F1126] hover:bg-[#1C1C72] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle size={14} />
              <span>Discuss a Similar Project</span>
            </a>
          </div>

          <Link
            href="/design-studio"
            className="text-xs font-mono uppercase tracking-[0.14em] text-[#5C6070] hover:text-[#0F1126] transition-colors"
          >
            2020–2024 Archive &rarr;
          </Link>
        </section>

        <nav
          aria-label="2026 Portfolio Navigation"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#0F1126]/12 pt-8"
        >
          <Link href={`/portfolio/2026/${prev.slug}`} className="group space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#646878]">
              Previous &middot; {String(prev.order).padStart(2, '0')}
            </span>
            <span className="block text-xl font-semibold text-[#0F1126] group-hover:text-[#1C1C72] transition-colors">
              {prev.title}
            </span>
          </Link>
          <Link
            href={`/portfolio/2026/${next.slug}`}
            className="group space-y-1 md:text-right"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#646878]">
              Next &middot; {String(next.order).padStart(2, '0')}
            </span>
            <span className="block text-xl font-semibold text-[#0F1126] group-hover:text-[#1C1C72] transition-colors">
              {next.title}
            </span>
          </Link>
        </nav>
      </main>

      <footer className="mt-20 bg-[#F6F5F1] border-t border-[#0F1126]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-10 flex flex-col sm:flex-row justify-between gap-4 sm:items-end text-xs text-[#5C6070]">
          <div className="space-y-0.5">
            <div className="font-semibold text-[#0F1126]">AGNAA Design Studio &amp; Constructions</div>
            <div>Ar. M. Sridhar Chauhan &middot; COA Reg. CA/2023/161405</div>
          </div>
          <div className="sm:text-right space-x-5 font-mono text-[11px] uppercase tracking-[0.14em]">
            <Link href="/" className="hover:text-[#0F1126]">Home</Link>
            <Link href="/portfolio/2026" className="text-[#1C1C72] font-semibold hover:underline underline-offset-4">2026 Folio</Link>
            <Link href="/design-studio" className="hover:text-[#0F1126]">All Projects</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
