import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Architecture & Construction Hyderabad | Design to Handover — AGNAA',
  description:
    'Complete design and build for homes, hospitals, and commercial spaces in Hyderabad from ₹1,750/sft — stage-by-stage payments, direct material billing, and NBC 2026 standards.',
  alternates: {
    canonical: 'https://agnaa.in/constructions',
  },
  openGraph: {
    title: 'Architecture & Construction Hyderabad | Design to Handover — AGNAA',
    description:
      'Complete design and construction in Hyderabad with stage-by-stage payments, direct supplier billing, and architect-led site supervision.',
    url: 'https://agnaa.in/constructions',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA Design & Build Construction' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Architecture & Construction Hyderabad | AGNAA',
    description: 'Design to handover in Hyderabad from ₹1,750/sft with transparent billing.',
    images: ['/og-image.png'],
  },
};

export default function ConstructionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
