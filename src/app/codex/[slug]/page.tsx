import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calculator } from 'lucide-react';
import { ALL_GEO_QUESTIONS, type GeoQuestionEntry } from '@/data/geo';
import { AGNAA_WHATSAPP_URL } from '@/lib/schema';

interface Props {
  params: Promise<{ slug: string }>;
}

function getUniqueCodexEntries(): GeoQuestionEntry[] {
  const seen = new Set<string>();
  const out: GeoQuestionEntry[] = [];
  for (const item of ALL_GEO_QUESTIONS) {
    if (!item.slug || seen.has(item.slug)) continue;
    seen.add(item.slug);
    out.push(item);
  }
  return out;
}

const UNIQUE_CODEX_ENTRIES = getUniqueCodexEntries();
const CODEX_BY_SLUG = new Map(UNIQUE_CODEX_ENTRIES.map((e) => [e.slug, e]));

export async function generateStaticParams() {
  return UNIQUE_CODEX_ENTRIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = CODEX_BY_SLUG.get(slug);
  if (!entry) return { title: 'Reference Not Found | AGNAA Codex' };

  const title = `${entry.question.slice(0, 62)} | AGNAA Codex`;
  const description = entry.shortAnswer.slice(0, 158);

  return {
    title,
    description,
    alternates: { canonical: `https://agnaa.in/codex/${entry.slug}` },
    openGraph: {
      title: entry.question,
      description,
      url: `https://agnaa.in/codex/${entry.slug}`,
      siteName: 'AGNAA Design Studio',
      type: 'article',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: entry.question }],
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.question,
      description,
      images: ['/og-image.png'],
    },
  };
}

export default async function CodexEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = CODEX_BY_SLUG.get(slug);
  if (!entry) notFound();

  const siblings = UNIQUE_CODEX_ENTRIES.filter(
    (e) => e.category === entry.category && e.slug !== entry.slug
  ).slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: entry.question,
        description: entry.shortAnswer,
        url: `https://agnaa.in/codex/${entry.slug}`,
        about: entry.categoryLabel,
        author: {
          '@type': 'Person',
          name: 'Ar. M. Sridhar Chauhan',
          identifier: 'CA/2023/161405',
          url: 'https://agnaa.in/about',
        },
        publisher: {
          '@type': 'Organization',
          name: 'AGNAA Design Studio',
          url: 'https://agnaa.in',
        },
        isBasedOn: entry.sourceBook,
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: { '@type': 'Answer', text: entry.shortAnswer },
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://agnaa.in' },
          { '@type': 'ListItem', position: 2, name: 'Building Code Library', item: 'https://agnaa.in/codex' },
          {
            '@type': 'ListItem',
            position: 3,
            name: entry.question,
            item: `https://agnaa.in/codex/${entry.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-white min-h-screen text-[#0B0C10] font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-[880px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-24 space-y-12">
        <div className="space-y-5 border-b border-black/[0.08] pb-8">
          <Link
            href="/codex"
            className="inline-flex items-center gap-1.5 text-[13px] text-[#6E6E73] hover:text-[#0B0C10]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Architectural Codex</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#1C1C72]">
            <span>{entry.categoryLabel}</span>
            <span className="text-[#6E6E73]">·</span>
            <span className="text-[#6E6E73]">{entry.codeClause}</span>
          </div>

          <h1 className="text-[clamp(28px,4vw,44px)] font-semibold tracking-[-0.03em] leading-[1.12]">
            {entry.question}
          </h1>

          <p className="text-[13px] text-[#6E6E73]">
            Reference: <strong className="text-[#0B0C10] font-medium">{entry.sourceBook}</strong> ·
            Reviewed by{' '}
            <Link href="/about" className="text-[#1C1C72] hover:underline underline-offset-4">
              Ar. M. Sridhar Chauhan (COA CA/2023/161405)
            </Link>
          </p>
        </div>

        {/* Direct Answer Box (GEO / AI Snippet Target) */}
        <section className="rounded-3xl bg-[#F5F5F7] border border-black/[0.06] p-6 sm:p-8 space-y-2.5">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#1C1C72]">
            Direct Answer
          </p>
          <p className="text-[16px] sm:text-[17.5px] leading-[1.65] font-medium text-[#0B0C10]">
            {entry.shortAnswer}
          </p>
        </section>

        {/* Technical Specifications HTML Table */}
        {entry.technicalSpecs && entry.technicalSpecs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em]">
              Key Dimensions &amp; Specifications
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-black/[0.08]">
              <table className="w-full text-left border-collapse text-[14px]">
                <thead>
                  <tr className="bg-[#F5F5F7] border-b border-black/[0.08] text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
                    <th className="py-3 px-4">Parameter</th>
                    <th className="py-3 px-4">Standard / Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06]">
                  {entry.technicalSpecs.map((spec) => (
                    <tr key={spec.label}>
                      <td className="py-3 px-4 text-[#55575E]">{spec.label}</td>
                      <td className="py-3 px-4 font-semibold text-[#0B0C10]">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Detailed Explanation */}
        <section className="space-y-3">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em]">Engineering Context</h2>
          <p className="text-[15.5px] leading-[1.75] text-[#3A404D]">{entry.detailedExplanation}</p>
        </section>

        {/* Hyderabad Applicability */}
        {entry.hyderabadContext && (
          <section className="rounded-2xl border border-black/[0.08] p-6 space-y-2">
            <h2 className="text-[17px] font-semibold tracking-[-0.015em]">
              Hyderabad &amp; Telangana Context
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#55575E]">{entry.hyderabadContext}</p>
          </section>
        )}

        {/* Studio Benchmark */}
        {entry.agnaaExecution && (
          <section className="rounded-2xl bg-[#F5F5F7] p-6 space-y-2">
            <h2 className="text-[17px] font-semibold tracking-[-0.015em]">
              How AGNAA Applies This in Practice
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#3A404D]">{entry.agnaaExecution}</p>
          </section>
        )}

        {/* Conversion CTA Bridge */}
        <section className="rounded-3xl bg-[#0B0C10] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-[46ch]">
            <h2 className="text-[21px] font-semibold tracking-[-0.02em]">
              Need this checked on your actual plot?
            </h2>
            <p className="text-[14px] text-white/65">
              Share your plot dimensions or drawings for a practical feasibility review with Ar. M. Sridhar Chauhan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/start-project"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#0B0C10] hover:bg-[#F5F5F7] text-[13px] font-medium"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            {entry.relatedCalculatorUrl && (
              <Link
                href={entry.relatedCalculatorUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/25 hover:border-white/50 text-white text-[13px] font-medium"
              >
                <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{entry.relatedCalculatorLabel || 'Open Calculator'}</span>
              </Link>
            )}
            <a
              href={AGNAA_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full border border-white/25 hover:border-white/50 text-white text-[13px] font-medium"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Related Codex Entries */}
        {siblings.length > 0 && (
          <section className="space-y-4 pt-2 border-t border-black/[0.08]">
            <h2 className="text-[18px] font-semibold tracking-[-0.02em]">
              More in {entry.categoryLabel}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {siblings.map((sib) => (
                <li key={sib.slug}>
                  <Link
                    href={`/codex/${sib.slug}`}
                    className="block rounded-2xl bg-[#F5F5F7] hover:bg-black/[0.06] p-4 text-[14px] font-medium text-[#0B0C10] transition-colors"
                  >
                    {sib.question}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
