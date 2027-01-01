import type { Metadata } from 'next';
import CadVastuWorkbench from '@/components/cad-vastu/CadVastuWorkbench';

export const metadata: Metadata = {
  title: 'AGNAA CAD Vastu AI — Deterministic Sthapatya Veda & NBC 2026 Compliance Engine',
  description:
    'Deterministic CAD geometry engine evaluating 1,265 classical Vāstu checks across 17 Sanskrit treatises and 64 BIS NBC 2026 statutory checks (1,329 unified rules) with 0%-demolition remediation and the Nupur Unit 110 prototype.',
  alternates: {
    canonical: 'https://agnaa.in/cad-vastu',
  },
  openGraph: {
    title: 'AGNAA CAD Vastu AI — Deterministic Sthapatya Veda & NBC 2026 Compliance Engine',
    description:
      '1,265 Vāstu checks across 17 classical Sanskrit treatises + 64 BIS NBC 2026 statutory checks with verbatim Devanagari verses and the 0%-demolition Nupur Unit 110 case study.',
    url: 'https://agnaa.in/cad-vastu',
    siteName: 'AGNAA Design Studio',
    type: 'website',
  },
};

export default function CadVastuPage() {
  return <CadVastuWorkbench />;
}
