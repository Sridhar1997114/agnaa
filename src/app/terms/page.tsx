import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | AGNAA Design Studio',
  description:
    'Engagement terms, planning calculator disclaimers, stage-by-stage payment terms, and studio policies for agnaa.in.',
  alternates: {
    canonical: 'https://agnaa.in/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen text-[#0B0C10]">
      <main className="max-w-[780px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-24 space-y-12">
        <header className="space-y-3 border-b border-black/[0.08] pb-8">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6E73]">
            Legal &amp; Studio Policies
          </p>
          <h1 className="text-[clamp(30px,4.5vw,44px)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0B0C10]">
            Terms of Service
          </h1>
          <p className="text-[14px] text-[#6E6E73]">
            Last updated: December 30, 2026 · AGNAA Design Studio · Ar. M. Sridhar Chauhan (COA Reg. CA/2023/161405)
          </p>
        </header>

        <section className="space-y-8 text-[15px] leading-[1.7] text-[#3A404D]">
          <div className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
              1. Planning Calculators &amp; Cost Estimates
            </h2>
            <p>
              Online calculators, area studies, and instant cost estimates on agnaa.in are planning guides based on typical Hyderabad material and labour rates. Final project pricing and structural drawings are governed exclusively by a signed scope agreement and site-specific soil and survey verification.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
              2. Design, Build &amp; Payment Milestones
            </h2>
            <p>
              For complete design-and-build projects, payments are split into clear construction stages agreed before work begins. Each stage is released after on-site inspection and sign-off, with direct supplier bills shared for major materials so pricing remains transparent.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
              3. Building Code &amp; Municipal References
            </h2>
            <p>
              References to GHMC G.O. Ms. 168, TG-bPASS, HMDA zoning, and NBC 2026 inside the Architectural Codex and journal are educational references. Permit submissions require verified site survey drawings signed by a registered architect or licensed structural engineer.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
              4. Free Software (AVA — AGNAA Voice Agent)
            </h2>
            <p>
              AVA is provided free of charge for local, offline use on Windows. See our{' '}
              <Link href="/privacy#ava" className="text-[#1C1C72] underline underline-offset-4">
                Privacy Policy
              </Link>{' '}
              for full details on local audio processing and zero data collection.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0B0C10]">
              5. Jurisdiction
            </h2>
            <p>
              Formal architectural and construction agreements executed with AGNAA Design Studio are governed by the laws of India under the jurisdiction of Hyderabad, Telangana.
            </p>
          </div>
        </section>

        <div className="pt-4 border-t border-black/[0.08] flex flex-wrap gap-6 text-[13px]">
          <Link href="/" className="font-medium text-[#1C1C72] hover:underline underline-offset-4">
            ← Back to home
          </Link>
          <Link href="/privacy" className="text-[#6E6E73] hover:text-[#0B0C10]">
            Privacy Policy
          </Link>
          <Link href="/start-project" className="text-[#6E6E73] hover:text-[#0B0C10]">
            Start a Project
          </Link>
        </div>
      </main>
    </div>
  );
}
