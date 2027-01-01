import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Design Studio & Portfolio | AGNAA Architects Hyderabad',
  description:
    'Explore 114+ commissions across homes, hospitals, heritage conservation, urban masterplans, interiors, and software led by Ar. M. Sridhar Chauhan (SPA New Delhi).',
  alternates: {
    canonical: 'https://agnaa.in/design-studio',
  },
  openGraph: {
    title: 'Design Studio & Portfolio | AGNAA Architects Hyderabad',
    description:
      '114+ architectural, interior, urban design, and software works by Ar. M. Sridhar Chauhan (SPA New Delhi).',
    url: 'https://agnaa.in/design-studio',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA Design Studio Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Design Studio & Portfolio | AGNAA Architects Hyderabad',
    description: 'Architecture, interiors, heritage, and urban works by Ar. M. Sridhar Chauhan.',
    images: ['/og-image.png'],
  },
};

export default function DesignStudioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
