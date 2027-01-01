import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AGNAA Foundation | Public Knowledge, Heritage & Free Local Tools',
  description:
    'Open building safety education, urban canopy cooling research in Hyderabad, Indian heritage stewardship, and lifetime-free private desktop software.',
  alternates: {
    canonical: 'https://agnaa.in/foundation',
  },
  openGraph: {
    title: 'AGNAA Foundation | Public Knowledge & Free Local Tools',
    description:
      'Building safety literacy, heritage conservation, urban cooling research, and free offline software.',
    url: 'https://agnaa.in/foundation',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA Foundation' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AGNAA Foundation | Public Knowledge & Free Local Tools',
    description: 'Building safety literacy, heritage stewardship, and free offline tools.',
    images: ['/og-image.png'],
  },
};

export default function FoundationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
