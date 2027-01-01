import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Instant Construction Cost Estimator | AGNAA Hyderabad',
  description:
    'Estimate realistic home and villa construction budgets and design fees for Hyderabad plots with instant stage-by-stage breakdowns.',
  alternates: {
    canonical: 'https://agnaa.in/estimate',
  },
  openGraph: {
    title: 'Instant Construction Cost Estimator | AGNAA Hyderabad',
    description:
      'Estimate realistic house construction and design budgets across Hyderabad with instant breakdowns.',
    url: 'https://agnaa.in/estimate',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA Cost Estimator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Instant Construction Cost Estimator | AGNAA Hyderabad',
    description: 'Estimate home construction and design budgets across Hyderabad.',
    images: ['/og-image.png'],
  },
};

export default function EstimateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
