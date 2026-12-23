import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AVA — AGNAA VOICE AGENT v2.0 | Speak. Paste. Private.',
  description:
    'AVA — AGNAA VOICE AGENT. When your PC can do it, why pay online with compromised privacy? Free forever, 100% local voice-to-text across WhatsApp, Gmail, Slack, Docs, Notion, and every app.',
  alternates: {
    canonical: 'https://agnaa.in/voice',
  },
  openGraph: {
    title: 'AVA — AGNAA VOICE AGENT v2.0 | Speak. Paste. Private.',
    description:
      '100% private local AI voice-to-text for Windows. 0 bytes uploaded. ~270ms latency. Free forever.',
    url: 'https://agnaa.in/voice',
    siteName: 'AGNAA',
    type: 'website',
    images: [
      {
        url: '/ava-release/01-ava-v2-apple-hero.png',
        width: 1920,
        height: 1080,
        alt: 'AVA — AGNAA VOICE AGENT v2.0',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AVA — AGNAA VOICE AGENT v2.0',
    description: 'When your PC can do it, why pay online with compromised privacy?',
    images: ['/ava-release/01-ava-v2-apple-hero.png'],
  },
};

export default function VoiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
