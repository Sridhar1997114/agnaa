import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AGNAA AI Advisor | Hyderabad Construction & Byelaw Assistant',
  description:
    'Ask AGNAA AI about Hyderabad construction costs, GHMC setbacks, building approvals, RCC quantities, and plot planning.',
  alternates: {
    canonical: 'https://agnaa.in/ai',
  },
  openGraph: {
    title: 'AGNAA AI Advisor | Hyderabad Construction & Byelaw Assistant',
    description:
      'Instant planning answers for Hyderabad plots, building rules, and rough construction budgets.',
    url: 'https://agnaa.in/ai',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AGNAA AI Advisor' }],
  },
};

export default function AiLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
