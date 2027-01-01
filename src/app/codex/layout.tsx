import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Architectural Codex | NBC 2026 & GHMC Building Rules Library',
  description:
    'Searchable architectural reference covering NBC 2026 standards, GHMC setback rules, Neufert ergonomics, and Hyderabad construction engineering.',
  alternates: {
    canonical: 'https://agnaa.in/codex',
  },
  openGraph: {
    title: 'Architectural Codex | NBC 2026 & GHMC Building Rules Library',
    description:
      'Practical building code library covering NBC 2026, GHMC setbacks, Neufert ergonomics, and Deccan engineering.',
    url: 'https://agnaa.in/codex',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA Architectural Codex' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Architectural Codex | NBC 2026 & GHMC Rules',
    description: 'Practical reference on NBC 2026, GHMC byelaws, and building engineering.',
    images: ['/og-image.png'],
  },
};

export default function CodexLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
