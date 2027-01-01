import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '12 Free Architecture & Construction Calculators | AGNAA',
  description:
    'Free planning calculators for GHMC setbacks, FAR/FSI area, RCC slab concrete, TMT steel, AAC blocks, tiles, paint, Vastu/Ayadi, and home interior budgets.',
  alternates: {
    canonical: 'https://agnaa.in/calc',
  },
  openGraph: {
    title: '12 Free Architecture & Construction Calculators | AGNAA',
    description:
      'Free calculators for GHMC setbacks, FAR/FSI, RCC steel, AAC blocks, tiles, paint, Vastu/Ayadi, and interior budgets.',
    url: 'https://agnaa.in/calc',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA Free Construction Calculators' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '12 Free Architecture & Construction Calculators | AGNAA',
    description: 'Instant planning tools for Hyderabad plots, materials, and build budgets.',
    images: ['/og-image.png'],
  },
};

export default function CalcLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
