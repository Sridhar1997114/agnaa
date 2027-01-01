import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Space_Grotesk, Outfit, Space_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FooterWrapper } from '@/components/FooterWrapper';
import { buildGlobalSchemaGraph } from '@/lib/schema';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });
const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'AGNAA | Architects, 3D Plot Cost & GHMC Studio — Hyderabad',
  description:
    'Check your Hyderabad plot in 3D with live GHMC G.O. Ms. 168 setbacks, 1–10 floors & transparent build costs (₹1,700–₹2,400/sft). Led by Ar. M. Sridhar Chauhan (SPA New Delhi, COA CA/2023/161405).',
  metadataBase: new URL('https://agnaa.in'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  keywords: [
    'Architects in Hyderabad',
    'Home & Villa Architects Hyderabad',
    'Design and Build Construction Hyderabad',
    'Architects Financial District Gachibowli',
    'Architects Kokapet Jubilee Hills',
    'Hospital & Institutional Architects Telangana',
    'Ar. M. Sridhar Chauhan',
    'SPA Delhi Architect Hyderabad',
    'GHMC Setback Rules & Building Approvals',
    'NBC 2026 Building Standards',
    'Construction Cost Calculator Hyderabad',
    'AGNAA Design Studio',
    'AVA Offline Voice Agent',
  ],
  alternates: {
    canonical: 'https://agnaa.in',
  },
  openGraph: {
    title: 'AGNAA | Architecture, Interiors, Construction & Software in Hyderabad',
    description:
      'Led by Ar. M. Sridhar Chauhan (SPA New Delhi, CA/2023/161405). 114+ commissions across homes, hospitals, urban design, interiors, and offline software.',
    url: 'https://agnaa.in',
    siteName: 'AGNAA Design Studio',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AGNAA Design Studio — Architecture, Construction & Software in Hyderabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AGNAA | Architecture, Interiors, Construction & Software in Hyderabad',
    description:
      'Led by Ar. M. Sridhar Chauhan (SPA New Delhi, CA/2023/161405). 114+ commissions across India.',
    images: ['/og-image.png'],
  },
  other: {
    'geo.region': 'IN-TG',
    'geo.placename': 'Hyderabad, Financial District, Gachibowli',
    'geo.position': '17.4156;78.3478',
    ICBM: '17.4156, 78.3478',
  },
};

export const viewport: import('next').Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const fbPixelId = process.env.NEXT_PUBLIC_FB_PIXEL_ID?.trim();
  const schemaGraph = buildGlobalSchemaGraph();

  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM Context Summary" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
      </head>
      <body className={`${inter.variable} ${space.variable} ${outfit.variable} ${spaceMono.variable} font-sans`}>
        {gaId && /^G-[A-Z0-9]+$/i.test(gaId) && (
          <>
            <Script
              id="google-analytics-tag"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}

        {fbPixelId && /^\d+$/.test(fbPixelId) && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${fbPixelId}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}

        <Header />
        <main className="min-h-screen">{children}</main>
        <FooterWrapper>
          <Footer />
        </FooterWrapper>
      </body>
    </html>
  );
}
