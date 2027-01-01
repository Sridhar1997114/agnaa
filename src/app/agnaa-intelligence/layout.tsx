import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AGNAA Intelligence | Hyderabad Construction & Plot Advisor',
  description:
    'Interactive planning assistant for Hyderabad house construction costs, GHMC setbacks, bricks, RCC slab quantities, and BOQ guidance.',
  alternates: {
    canonical: 'https://ai.agnaa.in',
  },
  openGraph: {
    title: 'AGNAA Intelligence | Hyderabad Construction & Plot Advisor',
    description:
      'Instant planning guidance for Hyderabad house costs, setbacks, and material estimates.',
    url: 'https://ai.agnaa.in',
    siteName: 'AGNAA Design Studio',
    type: 'website',
  },
};

export default function AgnaaIntelligenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
