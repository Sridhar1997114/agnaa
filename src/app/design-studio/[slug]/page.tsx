import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Download, MessageCircle } from 'lucide-react';
import {
  BENTO_SHOWCASES,
  MASTER_STUDIO_REGISTRY,
  StudioProject,
} from '@/data/studioProjects';
import {
  PORTFOLIO_2026_PDF_URL,
  PORTFOLIO_2026_PDF_SIZE,
} from '@/data/portfolio2026';

type Params = { params: Promise<{ slug: string }> };

function findProject(slug: string): StudioProject | undefined {
  return (
    BENTO_SHOWCASES.find((p) => p.id === slug) ??
    MASTER_STUDIO_REGISTRY.find((p) => p.id === slug)
  );
}

function uniqueRegistry(): StudioProject[] {
  const seen = new Set<string>();
  return MASTER_STUDIO_REGISTRY.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return { title: 'Studio Archive | AGNAA' };
  const isSoftware = project.discipline === 'Software & Systems';
  return {
    title: `${project.title} | AGNAA`,
    description: project.scope,
    alternates: { canonical: `https://agnaa.in/design-studio/${project.id}` },
    openGraph: {
      title: project.title,
      description: project.scope,
      images: !isSoftware && project.image ? [{ url: project.image }] : undefined,
    },
  };
}

export default async function ProjectDossierPage({ params }: Params) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const order = uniqueRegistry();
  const idx = order.findIndex((p) => p.id === project.id);
  const prev = order[(idx - 1 + order.length) % order.length];
  const next = order[(idx + 1) % order.length];

  const isSoftware = project.discipline === 'Software & Systems';
  const showImage = !isSoftware && Boolean(project.image);

  const facts: [string, string][] = [
    ['Discipline', project.discipline],
    ['Type', project.type],
    ['Year', project.year],
    ['Location', project.location],
    ['Context', project.clientOrContext],
  ];

  const whatsappUrl = `https://wa.me/918826214348?text=${encodeURIComponent(
    `Hi Ar. Sridhar, I was reviewing "${project.title}" (${project.year}) on agnaa.in and would like to discuss a similar commission.`
  )}`;

  return (
    <div className="min-h-screen bg-white text-[#0F1126] font-sans antialiased pb-24">
      {/* Minimal Sticky Chrome matching /portfolio/2026 */}
      <header className="sticky top-0 z-40 border-b border-[#0F1126]/10 bg-white/95 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-14 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em]">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/design-studio"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0F1126] hover:text-[#1C1C72] transition-colors shrink-0"
            >
              <ArrowLeft size={14} />
              <span>Studio Archive</span>
            </Link>
            <span className="text-[#0F1126]/20">/</span>
            <span className="text-[#1C1C72] font-bold shrink-0">{project.year}</span>
            <span className="hidden sm:inline text-[#5C6070] truncate">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/portfolio/2026"
              className="hidden md:inline text-[#5C6070] hover:text-[#0F1126] transition-colors"
            >
              2026 Portfolio
            </Link>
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
              <span className="text-[#1C1C72] font-bold">{project.year}</span>
              <span>&middot;</span>
              <span>{project.discipline}</span>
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
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="font-mono uppercase tracking-[0.14em] text-[#8A8E9E] text-[10px]">
                  {label}
                </dt>
                <dd className="font-semibold text-[#0F1126] text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Clean Single Image Frame (omit mismatched stand-in building photos for software entries) */}
        {showImage && (
          <figure className="space-y-3">
            <div className="w-full overflow-hidden bg-[#F6F5F1] border border-[#0F1126]/8 flex items-center justify-center">
              <img
                src={project.image}
                alt={project.title}
                className="w-full max-h-[76vh] object-contain"
              />
            </div>
            <figcaption className="text-xs text-[#8A8E9E]">
              {project.type} &middot; {project.location} &middot; {project.year}
            </figcaption>
          </figure>
        )}

        {/* Key Notes (only when explicitly recorded in the registry) */}
        {project.specs && project.specs.length > 0 && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#0F1126]/12 pt-12">
            <div className="lg:col-span-4 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8A8E9E]">
                Project Notes
              </div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">
                Scope &amp; Specifications
              </h2>
            </div>

            <ul className="lg:col-span-8 border-t border-[#0F1126]/12 divide-y divide-[#0F1126]/10">
              {project.specs.map((spec) => (
                <li key={spec} className="py-4 text-sm sm:text-base text-[#0F1126]">
                  {spec}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Actions */}
        <section className="border-t border-[#0F1126]/12 pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F1126] hover:bg-[#1C1C72] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle size={14} />
              <span>Discuss a Similar Project</span>
            </a>
            <a
              href={PORTFOLIO_2026_PDF_URL}
              download="AGNAA_2026_Selected_Works_Portfolio.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F1126]/15 hover:border-[#1C1C72] text-xs font-semibold transition-colors"
            >
              <Download size={14} className="text-[#1C1C72]" />
              <span>2026 Portfolio PDF ({PORTFOLIO_2026_PDF_SIZE})</span>
            </a>
          </div>

          <Link
            href="/portfolio/2026"
            className="text-xs font-mono uppercase tracking-[0.14em] text-[#5C6070] hover:text-[#0F1126] transition-colors"
          >
            2026 Selected Works &rarr;
          </Link>
        </section>

        {/* Previous / Next Archive Navigation */}
        <nav
          aria-label="Studio Archive Navigation"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#0F1126]/12 pt-8"
        >
          <Link href={`/design-studio/${prev.id}`} className="group space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#646878]">
              Previous &middot; {prev.year}
            </span>
            <span className="block text-xl font-semibold text-[#0F1126] group-hover:text-[#1C1C72] transition-colors">
              {prev.title}
            </span>
          </Link>
          <Link
            href={`/design-studio/${next.id}`}
            className="group space-y-1 md:text-right"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#646878]">
              Next &middot; {next.year}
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
