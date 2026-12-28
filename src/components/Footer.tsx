import React from 'react';
import Link from 'next/link';
import { AgnaaLogoMark } from '@/components/portfolio/Portfolio2026Marks';

const WHATSAPP_URL = `https://wa.me/918826214348?text=${encodeURIComponent(
  'Hi Ar. Sridhar, I found AGNAA.in and would like to discuss a project.'
)}`;

export const Footer = () => {
  return (
    <footer className="bg-[#F5F5F7] border-t border-black/[0.08] text-[#6E6E73]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-14 pb-10 space-y-12">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-10 text-[13px]">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[#0B0C10]">
              <AgnaaLogoMark className="w-7 h-[20px]" />
              <span className="text-[13px] font-semibold tracking-[0.16em] uppercase">AGNAA</span>
            </Link>
            <p className="text-[13px] leading-[1.6] text-[#6E6E73] max-w-[34ch]">
              Buildings, interiors, urban masterplans, films, and sovereign local software — from one studio in Hyderabad.
            </p>
            <p className="text-[12px] text-[#0B0C10] font-medium">
              Ar. M. Sridhar Chauhan · SPA Delhi · CA/2023/161405
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0C10]">
              Studio
            </h4>
            <ul className="space-y-2.5">
              <li><Link href="/portfolio/2026" className="hover:text-[#0B0C10] transition-colors">2026 Selected Works</Link></li>
              <li><Link href="/design-studio" className="hover:text-[#0B0C10] transition-colors">All Projects</Link></li>
              <li><Link href="/constructions" className="hover:text-[#0B0C10] transition-colors">Constructions</Link></li>
              <li><Link href="/blog" className="hover:text-[#0B0C10] transition-colors">Research Journal</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0C10]">
              Products
            </h4>
            <ul className="space-y-2.5">
              <li><Link href="/voice" className="hover:text-[#0B0C10] transition-colors">AVA — Voice Agent</Link></li>
              <li><a href="https://spaarc.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#0B0C10] transition-colors">SPARC</a></li>
              <li><a href="https://fine8.life" target="_blank" rel="noopener noreferrer" className="hover:text-[#0B0C10] transition-colors">Fine8</a></li>
              <li><Link href="/foundation" className="hover:text-[#0B0C10] transition-colors">Foundation</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0C10]">
              Connect
            </h4>
            <ul className="space-y-2.5">
              <li><a href="https://www.instagram.com/agnaa.in" target="_blank" rel="noopener noreferrer me" className="hover:text-[#0B0C10] transition-colors">Instagram</a></li>
              <li><a href="https://www.linkedin.com/company/agnaa" target="_blank" rel="noopener noreferrer me" className="hover:text-[#0B0C10] transition-colors">LinkedIn</a></li>
              <li><a href="https://www.youtube.com/@agnaadesignstudio" target="_blank" rel="noopener noreferrer me" className="hover:text-[#0B0C10] transition-colors">YouTube</a></li>
              <li><a href="https://x.com/agnaastudio" target="_blank" rel="noopener noreferrer me" className="hover:text-[#0B0C10] transition-colors">X</a></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0C10]">
              Office
            </h4>
            <ul className="space-y-2.5">
              <li>469 TNGOs Colony, Financial District, Hyderabad 500032</li>
              <li><a href="mailto:sridhar.ar@agnaa.in" className="text-[#0B0C10] hover:text-[#2264E5] transition-colors">sridhar.ar@agnaa.in</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#0B0C10] transition-colors">+91 88262 14348</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#6E6E73]">
          <p>
            © 2026 AGNAA Design Studio. Council of Architecture CA/2023/161405. ·{' '}
            <Link href="/privacy" className="hover:text-[#0B0C10] underline underline-offset-4 decoration-black/20 transition-colors">
              Privacy Policy
            </Link>
          </p>
          <p className="inline-flex items-center gap-2 font-mono text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2264E5]" aria-hidden="true" />
            <span>AGNAA — Under Maintenance · Updating for New Year 2027</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
