'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AgnaaLogoMark } from '@/components/portfolio/Portfolio2026Marks';
import { AvaLaunchButton } from '@/components/home/AvaSpotlightCard';

const WHATSAPP_URL = `https://wa.me/918826214348?text=${encodeURIComponent(
  'Hi Ar. Sridhar, I found AGNAA.in and would like to discuss a project.'
)}`;

const NAV_LINKS = [
  { label: '2026', href: '/portfolio/2026' },
  { label: 'Work', href: '/design-studio' },
  { label: 'Build', href: '/constructions' },
  { label: 'Voice', href: '/voice' },
  { label: 'Journal', href: '/blog' },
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
    <header className="sticky top-0 left-0 right-0 z-40 h-[52px] bg-white/85 backdrop-blur-xl border-b border-black/[0.08]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-full flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#0B0C10] shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C72]"
          aria-label="AGNAA Home"
        >
          <AgnaaLogoMark className="w-[22px] h-[16px]" />
          <span className="text-[13px] font-semibold tracking-[0.14em] uppercase">AGNAA</span>
        </Link>

        {/* Calm Apple-style centered nav */}
        <nav className="hidden lg:flex items-center gap-7 text-[12px] tracking-[-0.005em]" aria-label="Primary navigation">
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

        {/* Right cluster: Inquire + top-right New Launch · AVA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-[#0B0C10] hover:bg-[#1C1C72] text-white text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C72]"
          >
            Inquire
          </a>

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

      {/* Clean full-screen white mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[52px] z-50 bg-white border-t border-black/[0.08] flex flex-col px-6 py-8">
          <nav className="flex flex-col divide-y divide-black/[0.06]" aria-label="Mobile navigation">
            <Link
              href="/"
              className="py-4 text-[22px] font-medium tracking-[-0.02em] text-[#0B0C10]"
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`py-4 text-[22px] font-medium tracking-[-0.02em] ${
                  isActive(link.href) ? 'text-[#2264E5]' : 'text-[#0B0C10]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pb-8 flex flex-col gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-[#0B0C10] text-white text-center text-[14px] font-medium"
            >
              Inquire on WhatsApp
            </a>
            <Link
              href="/client"
              className="w-full py-3 rounded-full bg-[#F5F5F7] text-[#0B0C10] text-center text-[13px] font-medium"
            >
              Client Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
