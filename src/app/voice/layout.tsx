import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AVA — AGNAA™ Voice Agent v2.0 | Speak Naturally. Free for Life.',
  description:
    'AVA — AGNAA™ Voice Agent. 100% private local Rust AI voice-to-text, lifetime free with zero cloud audio uploads. Works across Word, Chrome, Gmail, WhatsApp, Slack, Notion, VS Code & any text box.',
  icons: {
    icon: [
      { url: '/ava-brand/ava_logo.svg', type: 'image/svg+xml' },
      { url: '/ava-brand/ava.ico' },
    ],
    apple: [{ url: '/ava-brand/ava_badge_light_512.png', sizes: '512x512', type: 'image/png' }],
  },
  alternates: {
    canonical: 'https://agnaa.in/voice',
  },
  openGraph: {
    title: 'AVA — AGNAA™ Voice Agent v2.0 | Speak Naturally. Free for Life.',
    description:
      '100% private local Rust AI voice-to-text for Windows. Zero cloud audio uploads, ~270ms latency, lifetime free.',
    url: 'https://agnaa.in/voice',
    siteName: 'AGNAA',
    type: 'website',
    images: [
      {
        url: '/ava-release/01-ava-v2-apple-hero.png',
        width: 1920,
        height: 1080,
        alt: 'AVA — AGNAA™ Voice Agent v2.0',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AVA — AGNAA™ Voice Agent v2.0',
    description: '100% private local Rust AI dictation. Lifetime free. Zero cloud uploads.',
    images: ['/ava-release/01-ava-v2-apple-hero.png'],
  },
};

export default function VoiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
