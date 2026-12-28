import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | AGNAA™ & AVA Voice Agent',
  description:
    'Privacy Policy for agnaa.in and AVA — AGNAA™ Voice Agent (100% on-device local speech recognition, zero telemetry, Microsoft Store Policy 10.5 & 10.8.2).',
  alternates: {
    canonical: 'https://agnaa.in/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#0A0C10] selection:bg-[#2264E5] selection:text-white"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", sans-serif',
      }}
    >
      <main className="max-w-[780px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-24 space-y-12">
        <header className="space-y-3 border-b border-[#0A0C10]/10 pb-8">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5A6375]">
            Legal &amp; Data Privacy
          </p>
          <h1 className="text-[clamp(30px,4.5vw,44px)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0A0C10]">
            Privacy Policy
          </h1>
          <p className="text-[14px] text-[#5A6375]">
            Effective &amp; last updated: December 28, 2026 · Published by M. Sridhar Chauhan / AGNAA FOUNDATION (© 2026)
          </p>
        </header>

        {/* Section 1 */}
        <section className="space-y-4">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0A0C10]">
            1. Website &amp; Studio Inquiries (agnaa.in)
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#3A404D]">
            When you visit <strong>agnaa.in</strong> or submit a project inquiry, contact details you voluntarily share (such as your name, email address, phone number, and project brief) are used strictly to respond to your request and provide architectural or software support. We do not sell, rent, or trade personal information to third parties.
          </p>
        </section>

        {/* Section 2 — Exact Microsoft Store Policy 10.5 & 10.8.2 section */}
        <section
          id="ava"
          className="space-y-5 rounded-3xl bg-[#F8F9FC] border border-[#0A0C10]/10 p-6 sm:p-8 scroll-mt-20"
        >
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] leading-[1.25] text-[#0A0C10]">
            2. Zero-Telemetry Offline Software &amp; AVA — AGNAA™ Voice Agent
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#3A404D]">
            <strong>AVA — AGNAA™ Voice Agent</strong> (published under AGNAA by M. Sridhar Chauhan / AGNAA FOUNDATION, © 2026) runs local on-device AI speech recognition on your computer.
          </p>

          <ul className="space-y-4 text-[15px] leading-[1.7] text-[#3A404D] list-disc pl-5 marker:text-[#2264E5]">
            <li>
              <strong className="text-[#0A0C10]">
                100% On-Device Speech Processing (Microsoft Store Policy 10.5):
              </strong>{' '}
              All microphone audio capture, speech-to-text transcription, formatting, and read-aloud occur strictly locally on your device CPU/GPU. Audio recordings and transcripts are never uploaded to AGNAA servers or any third-party cloud, and are never used for AI training.
            </li>

            <li>
              <strong className="text-[#0A0C10]">Permissions Used:</strong>
              <ul className="mt-2.5 space-y-2.5 list-[circle] pl-5">
                <li>
                  <strong className="text-[#0A0C10]">
                    Microphone (<code className="text-[13px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded">microphone</code>):
                  </strong>{' '}
                  Accessed only while you actively hold or toggle dictation (<kbd className="text-[12.5px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded whitespace-nowrap">Ctrl + Win</kbd> / <kbd className="text-[12.5px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded whitespace-nowrap">Ctrl + Shift + Space</kbd> on Windows; <kbd className="text-[12.5px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded whitespace-nowrap">Option + Command</kbd> on macOS).
                </li>
                <li>
                  <strong className="text-[#0A0C10]">
                    Local Paste / Global Shortcut (macOS Accessibility, where applicable):
                  </strong>{' '}
                  Used solely to insert your local transcript into your active cursor position via clipboard paste (<kbd className="text-[12.5px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded whitespace-nowrap">Command+V</kbd>). No keystrokes or screen contents are recorded or transmitted.
                </li>
              </ul>
            </li>

            <li>
              <strong className="text-[#0A0C10]">
                Local-Only Storage, User Access &amp; Deletion Controls:
              </strong>{' '}
              Dictation history, lifetime word/time statistics, and Day-1 journals (
              <code className="text-[13px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded">AVA_Journal.md</code> /{' '}
              <code className="text-[13px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded">AVA_Journal.txt</code>
              ) are stored exclusively on your own device under{' '}
              <code className="text-[12.5px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded break-all">
                %APPDATA%\agnaa\ava\data
              </code>{' '}
              (Windows) or{' '}
              <code className="text-[12.5px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded break-all">
                ~/Library/Application Support/com.agnaa.ava
              </code>{' '}
              (macOS). You have full control at all times: you can copy or export entries (
              <code className="text-[13px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded">.md</code>
              ), clear your in-app feed (<strong>Clear</strong>), or permanently erase all locally stored data by deleting that data folder or uninstalling AVA.
            </li>

            <li>
              <strong className="text-[#0A0C10]">
                Offline Execution &amp; Optional Model Downloads:
              </strong>{' '}
              The Microsoft Store package (
              <code className="text-[13px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded">
                AVA - AGNAA Voice Agent
              </code>
              ) ships 100% offline out-of-the-box with bundled local speech weights and makes zero network requests by default. If you use the lightweight website installer (
              <code className="text-[13px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded">
                AVA-Web-Setup.exe
              </code>
              ) or manually switch to an optional downloadable language tier inside AVA, the app connects directly to Hugging Face (
              <code className="text-[13px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded">
                huggingface.co
              </code>
              ) solely to fetch open-source ONNX/GGML speech model weights to your disk with zero telemetry or tracking.
            </li>

            <li>
              <strong className="text-[#0A0C10]">
                No Account &amp; Optional Support (Microsoft Store Policy 10.8.2):
              </strong>{' '}
              No account or sign-in is required. AVA is lifetime free; optional UPI (
              <code className="text-[13px] font-mono bg-white border border-[#0A0C10]/10 px-1.5 py-0.5 rounded select-all">
                8826214348@ybl
              </code>
              ) or Razorpay support for AGNAA™ is strictly voluntary. Microsoft is not a sponsor or fundraiser.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-3 border-t border-[#0A0C10]/10 pt-8">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0A0C10]">
            3. Contact &amp; Privacy Requests
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#3A404D]">
            For any questions regarding this privacy policy or data inquiries, contact:
          </p>
          <div className="text-[14.5px] leading-[1.7] text-[#3A404D] space-y-0.5">
            <p className="font-semibold text-[#0A0C10]">M. Sridhar Chauhan · AGNAA FOUNDATION</p>
            <p>469 TNGOs Colony, Financial District, Hyderabad 500032, Telangana, India</p>
            <p>
              Email:{' '}
              <a
                href="mailto:sridhar.ar@agnaa.in"
                className="text-[#2264E5] underline underline-offset-4 decoration-[#2264E5]/30 hover:decoration-[#2264E5]"
              >
                sridhar.ar@agnaa.in
              </a>{' '}
              · Phone: +91 88262 14348
            </p>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#0A0C10]/10 text-[13px]">
          <Link
            href="/voice"
            className="text-[#2264E5] font-medium hover:underline underline-offset-4"
          >
            ← AVA — AGNAA™ Voice Agent
          </Link>
          <Link
            href="/"
            className="text-[#0A0C10] font-medium hover:text-[#2264E5] transition-colors"
          >
            Back to agnaa.in
          </Link>
        </div>
      </main>
    </div>
  );
}
