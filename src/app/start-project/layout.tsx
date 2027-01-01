import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '3D Plot Cost & GHMC Setback Calculator Hyderabad | AGNAA',
  description:
    'Check your Hyderabad plot in 4 quick steps: rotate 3D building, draw irregular plot shape, slide 1–10 floors, verify GHMC G.O. Ms. 168 Table-III & Table-IV setbacks, and get live estimates at ₹1,700 / ₹2,150 / ₹2,400 per sq.ft.',
  alternates: {
    canonical: 'https://agnaa.in/start-project',
  },
  openGraph: {
    title: 'Free 3D Plot, Cost & GHMC Setback Studio — AGNAA Hyderabad',
    description:
      'Rotate 3D massing, draw custom plots, check GHMC/TG-bPASS rules up to 10 floors, and send your brief directly to Ar. M. Sridhar Chauhan on WhatsApp.',
    url: 'https://agnaa.in/start-project',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA 3D Plot & GHMC Studio Hyderabad' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free 3D Plot, Cost & GHMC Setback Studio — AGNAA Hyderabad',
    description: 'Live 3D plot check with GHMC rules, 1–10 floors & ₹1,700–₹2,400/sft cost estimates.',
    images: ['/og-image.png'],
  },
};

export default function StartProjectLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
