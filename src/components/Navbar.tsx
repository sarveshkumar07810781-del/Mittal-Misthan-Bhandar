import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { LotusKalashEmblem } from './LotusKalashEmblem';
import { buildWhatsAppUrl, SHOP_CONTACT } from '../data/menuData';

const NAV_LINKS = [
  { label: 'Specialties', href: '#specialties' },
  { label: 'Shaadi Orders', href: '#shaadi-orders' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit-us' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappQuickOrder = buildWhatsAppUrl(
    'Namaste Mittal Misthan Bhandar! I would like to place an order for sweets/snacks.'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#430a15]/95 backdrop-blur-md border-b border-[#c59638]/35 text-[#fcf8f1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Emblem + Single-Line Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c479] rounded-sm"
        >
          <LotusKalashEmblem className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
          <span className="font-display text-sm sm:text-base lg:text-lg font-bold tracking-wide text-[#e5c479] whitespace-nowrap shrink-0">
            {SHOP_CONTACT.brandName}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#f4ead8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#e5c479] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c479] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappQuickOrder}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#241316] bg-[#e5c479] hover:bg-[#f2d68d] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fcf8f1]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#c59638]/40 text-[#f4ead8] hover:bg-[#5e111f] transition-colors focus-visible:outline-2 focus-visible:outline-[#e5c479]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#5e111f] border-t border-[#c59638]/25 px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 text-sm font-medium text-[#fcf8f1] hover:bg-[#430a15] rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
