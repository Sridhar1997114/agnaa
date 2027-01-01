import React from 'react';
import Link from 'next/link';
import { AgnaaLogoMark } from '@/components/portfolio/Portfolio2026Marks';
import {
  AGNAA_EMAIL,
  AGNAA_PHONE_DISPLAY,
  AGNAA_PHONE_TEL,
  AGNAA_WHATSAPP_URL,
} from '@/lib/schema';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-black/[0.08] text-[#6E6E73]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-16 pb-10 space-y-12">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-10 text-[13px]">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[#0B0C10]">
              <AgnaaLogoMark className="w-7 h-[20px]" />
              <span className="text-[13px] font-semibold tracking-[0.16em] uppercase">AGNAA</span>
            </Link>
            <p className="text-[13.5px] leading-[1.6] text-[#6E6E73] max-w-[36ch]">
              Homes, hospitals, interiors, urban masterplans, and private local software — designed and built with clarity in Hyderabad.
            </p>
            <p className="text-[12px] text-[#0B0C10] font-medium">
              Ar. M. Sridhar Chauhan · SPA New Delhi · COA CA/2023/161405
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0C10]">
              Studio
            </h4>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="hover:text-[#0B0C10] transition-colors">About &amp; Credentials</Link></li>
              <li><Link href="/portfolio/2026" className="hover:text-[#0B0C10] transition-colors">2026 Selected Works</Link></li>
              <li><Link href="/design-studio" className="hover:text-[#0B0C10] transition-colors">All Projects</Link></li>
              <li><Link href="/architects" className="hover:text-[#0B0C10] transition-colors">Areas &amp; Services</Link></li>
              <li><Link href="/constructions" className="hover:text-[#0B0C10] transition-colors">Design &amp; Build</Link></li>
              <li><Link href="/start-project" className="hover:text-[#0B0C10] transition-colors">Start a Project</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0C10]">
              Tools &amp; Reading
            </h4>
            <ul className="space-y-2.5">
              <li><Link href="/calc" className="hover:text-[#0B0C10] transition-colors">12 Free Calculators</Link></li>
              <li><Link href="/estimate" className="hover:text-[#0B0C10] transition-colors">Cost Estimator</Link></li>
              <li><Link href="/cad-vastu" className="hover:text-[#0B0C10] transition-colors">CAD Vastu Engine</Link></li>
              <li><Link href="/blog" className="hover:text-[#0B0C10] transition-colors">Research Journal (54)</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0C10]">
              Products &amp; Social
            </h4>
            <ul className="space-y-2.5">
              <li><Link href="/voice" className="hover:text-[#0B0C10] transition-colors">AVA — Voice Agent</Link></li>
              <li><Link href="/foundation" className="hover:text-[#0B0C10] transition-colors">AGNAA Foundation</Link></li>
              <li><a href="https://www.linkedin.com/company/agnaa-design" target="_blank" rel="noopener noreferrer me" className="hover:text-[#0B0C10] transition-colors">LinkedIn</a></li>
              <li><a href="https://www.instagram.com/agnaa_design" target="_blank" rel="noopener noreferrer me" className="hover:text-[#0B0C10] transition-colors">Instagram</a></li>
              <li><a href="https://www.youtube.com/@agnaadesignstudio" target="_blank" rel="noopener noreferrer me" className="hover:text-[#0B0C10] transition-colors">YouTube</a></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0C10]">
              Office
            </h4>
            <ul className="space-y-2.5">
              <li>469 TNGOs Colony, Financial District, Hyderabad 500032</li>
              <li><a href={`mailto:${AGNAA_EMAIL}`} className="text-[#0B0C10] hover:text-[#2264E5] transition-colors">{AGNAA_EMAIL}</a></li>
              <li><a href={AGNAA_PHONE_TEL} className="hover:text-[#0B0C10] transition-colors">{AGNAA_PHONE_DISPLAY}</a></li>
              <li><a href={AGNAA_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-[#1C1C72] font-medium hover:underline underline-offset-4">WhatsApp Direct ↗</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#6E6E73]">
          <p>
            © 2026 AGNAA Design Studio · Council of Architecture CA/2023/161405
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-[#0B0C10] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#0B0C10] transition-colors">
              Terms of Service
            </Link>
            <Link href="/llms.txt" className="hover:text-[#0B0C10] transition-colors font-mono text-[11px]">
              llms.txt
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
