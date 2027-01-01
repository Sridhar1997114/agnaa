import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getAreaPage, LOCAL_AREA_PAGES } from '@/data/seoLandingPages';
import {
  AGNAA_PHONE_DISPLAY,
  AGNAA_PHONE_TEL,
  AGNAA_WHATSAPP_URL,
} from '@/lib/schema';

interface Props {
  params: Promise<{ area: string }>;
}

export async function generateStaticParams() {
  return LOCAL_AREA_PAGES.map((p) => ({ area: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area } = await params;
  const page = getAreaPage(area);
  if (!page) return { title: 'Area Not Found | AGNAA' };

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `https://agnaa.in/architects/${page.slug}` },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `https://agnaa.in/architects/${page.slug}`,
      siteName: 'AGNAA Design Studio',
      type: 'website',
      images: [
        {
          url: page.featuredProject?.image || '/og-image.png',
          alt: page.name,
        },
      ],
    },
  };
}

export default async function LocalAreaDetailPage({ params }: Props) {
  const { area } = await params;
  const page = getAreaPage(area);
  if (!page) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://agnaa.in' },
          { '@type': 'ListItem', position: 2, name: 'Areas', item: 'https://agnaa.in/architects' },
          {
            '@type': 'ListItem',
            position: 3,
            name: page.name,
            item: `https://agnaa.in/architects/${page.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const siblings = LOCAL_AREA_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <div className="bg-white min-h-screen text-[#0B0C10] font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 sm:pb-24 border-b border-black/[0.06]">
        <Link
          href="/architects"
          className="inline-flex items-center gap-1.5 text-[13px] text-[#6E6E73] hover:text-[#0B0C10] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Hyderabad &amp; Telangana areas</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#1C1C72]">
              {page.eyebrow}
            </p>
            <h1 className="text-[clamp(36px,5vw,64px)] font-semibold tracking-[-0.04em] leading-[0.98]">
              {page.heroHeading}
            </h1>
            <p className="text-[16px] leading-[1.7] text-[#3A404D] max-w-[60ch]">
              {page.directAnswer}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/start-project"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[13.5px] font-medium transition-colors"
              >
                <span>Start a Project in {page.shortName}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={AGNAA_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-black/[0.12] hover:border-black/[0.3] text-[13.5px] font-medium"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={AGNAA_PHONE_TEL}
                className="px-2 text-[13.5px] font-medium text-[#1C1C72] hover:underline underline-offset-4"
              >
                {AGNAA_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {page.featuredProject && (
            <div className="lg:col-span-5">
              <Link href={page.featuredProject.href} className="group block space-y-3">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
                  <img
                    src={page.featuredProject.image}
                    alt={page.featuredProject.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="text-[12.5px] text-[#6E6E73]">
                  <span className="font-medium text-[#0B0C10]">{page.featuredProject.title}</span>{' '}
                  · {page.featuredProject.caption}
                </div>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Local Realities + Structured Table */}
      <section className="bg-[#F5F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em]">
              What matters on {page.shortName} plots.
            </h2>
            <ul className="space-y-4">
              {page.siteContext.map((note) => (
                <li key={note} className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#454850]">
                  <CheckCircle2 className="w-4 h-4 text-[#1C1C72] shrink-0 mt-1" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 overflow-x-auto rounded-3xl bg-white border border-black/[0.06] p-6 sm:p-8">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] mb-4">
              Quick Planning Reference — {page.shortName}
            </h2>
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-black/[0.1] text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
                  <th className="py-3 pr-4">Factor</th>
                  <th className="py-3 pr-4">Typical Guidance</th>
                  <th className="py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {page.typicalSpecs.map((row) => (
                  <tr key={row.label}>
                    <td className="py-3.5 pr-4 font-medium text-[#0B0C10] whitespace-nowrap">
                      {row.label}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-[#1C1C72]">{row.value}</td>
                    <td className="py-3.5 text-[#55575E]">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Recommended Services */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-8 border-b border-black/[0.06]">
        <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em]">
          Helpful Services &amp; Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {page.recommendedServices.map((svc) => (
            <Link
              key={svc.href}
              href={svc.href}
              className="group rounded-2xl bg-[#F5F5F7] border border-black/[0.06] hover:border-black/[0.18] p-6 space-y-2 transition-colors"
            >
              <h3 className="text-[17px] font-semibold group-hover:text-[#1C1C72]">{svc.title}</h3>
              <p className="text-[13.5px] leading-[1.6] text-[#55575E]">{svc.reason}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-black/[0.06]">
        <div className="lg:col-span-4 space-y-2">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">FAQs</p>
          <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em]">
            Common questions for {page.shortName}.
          </h2>
        </div>
        <div className="lg:col-span-8 divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {page.faqs.map((faq) => (
            <details key={faq.q} className="group py-5" open>
              <summary className="list-none cursor-pointer font-medium text-[16px] text-[#0B0C10]">
                {faq.q}
              </summary>
              <p className="pt-2.5 text-[14.5px] leading-[1.68] text-[#55575E]">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Other Areas */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 flex flex-wrap items-center gap-3 text-[13px]">
        <span className="font-mono uppercase tracking-[0.14em] text-[11px] text-[#6E6E73] mr-2">
          Nearby areas:
        </span>
        {siblings.map((s) => (
          <Link
            key={s.slug}
            href={`/architects/${s.slug}`}
            className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-black/[0.08] text-[#0B0C10] transition-colors"
          >
            {s.name}
          </Link>
        ))}
        <Link
          href="/about"
          className="ml-auto font-medium text-[#1C1C72] hover:underline underline-offset-4"
        >
          About Ar. M. Sridhar Chauhan →
        </Link>
      </section>
    </div>
  );
}
