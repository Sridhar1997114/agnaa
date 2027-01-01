'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AgnaaLogoMark } from '@/components/portfolio/Portfolio2026Marks';
import { AvaLaunchButton } from '@/components/home/AvaSpotlightCard';
import { AGNAA_PHONE_DISPLAY, AGNAA_PHONE_TEL, AGNAA_WHATSAPP_URL } from '@/lib/schema';

const NAV_LINKS = [
  { label: '2026', href: '/portfolio/2026' },
  { label: 'Work', href: '/design-studio' },
  { label: 'Build', href: '/constructions' },
  { label: 'Tools', href: '/calc' },
  { label: 'Journal', href: '/blog' },
  { label: 'Voice', href: '/voice' },
  { label: 'Foundation', href: '/foundation' },
] as const;

export const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const isPortal =
    pathname?.startsWith('/app') ||
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/login') ||
    pathname?.startsWith('/shop') ||
    pathname?.startsWith('/client') ||
    pathname?.startsWith('/pro');

  if (isPortal) return null;

  const isHome = pathname === '/';
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 left-0 right-0 z-40 h-[54px] bg-white/88 backdrop-blur-xl border-b border-black/[0.08]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-full flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#0B0C10] shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C72]"
          aria-label="AGNAA Home"
        >
          <AgnaaLogoMark className="w-[22px] h-[16px]" />
          <span className="text-[13px] font-semibold tracking-[0.14em] uppercase">AGNAA</span>
        </Link>

        {/* Clean single-row navigation */}
        <nav
          className="hidden lg:flex items-center gap-6 text-[12px] tracking-[-0.005em]"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C72] ${
                  active ? 'text-[#0B0C10] font-semibold' : 'text-[#6E6E73] hover:text-[#0B0C10]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right cluster: Start a Project + AVA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Link
            href="/start-project"
            className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[11.5px] font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C72]"
          >
            Start a Project
          </Link>

          <AvaLaunchButton onHome={isHome} />

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden p-1.5 rounded-full text-[#0B0C10] hover:bg-[#F5F5F7] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C72]"
          >
            {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Full-screen white mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[54px] z-50 bg-white border-t border-black/[0.08] flex flex-col px-6 py-6 overflow-y-auto">
          <nav className="flex flex-col divide-y divide-black/[0.06]" aria-label="Mobile navigation">
            <Link href="/" className="py-3.5 text-[20px] font-medium tracking-[-0.02em] text-[#0B0C10]">
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`py-3.5 text-[20px] font-medium tracking-[-0.02em] ${
                  isActive(link.href) ? 'text-[#2264E5]' : 'text-[#0B0C10]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/estimate" className="py-3.5 text-[20px] font-medium tracking-[-0.02em] text-[#0B0C10]">
              Cost Estimator
            </Link>
            <Link href="/cad-vastu" className="py-3.5 text-[20px] font-medium tracking-[-0.02em] text-[#0B0C10]">
              CAD Vastu Engine
            </Link>
          </nav>

          <div className="mt-8 pb-8 flex flex-col gap-2.5">
            <Link
              href="/start-project"
              className="w-full py-3.5 rounded-full bg-[#0B0C10] text-white text-center text-[14px] font-medium"
            >
              Start a Project
            </Link>
            <a
              href={AGNAA_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-full bg-[#F5F5F7] text-[#0B0C10] text-center text-[13px] font-medium"
            >
              WhatsApp Ar. Sridhar
            </a>
            <a
              href={AGNAA_PHONE_TEL}
              className="w-full py-2.5 text-center text-[13px] text-[#6E6E73]"
            >
              Call {AGNAA_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
