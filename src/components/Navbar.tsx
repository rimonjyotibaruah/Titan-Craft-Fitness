import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandCrest } from './BrandCrest';

interface NavbarProps {
  onOpenTrial: () => void;
  onNavigateHome?: () => void;
}

const NAV_LINKS = [
  { href: '#facilities', label: 'Facilities' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#my-pass', label: 'Check My Pass' },
];

export function Navbar({ onOpenTrial, onNavigateHome }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark (single-line) */}
        <a
          href="#top"
          onClick={() => {
            setMenuOpen(false);
            onNavigateHome?.();
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
        >
          <BrandCrest sizeClass="h-9 w-9" />
          <span className="font-display text-xl font-bold uppercase tracking-tight text-[#0F172A]">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Clean single-line anchor links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenTrial}
            className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] sm:inline-flex"
          >
            Claim 7-Day Trial
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5E7EB] bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#F1F5F9]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#0F172A] hover:text-[#B45309]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenTrial();
            }}
            className="mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
          >
            Claim 7-Day Trial
          </button>
        </nav>
      )}
    </header>
  );
}
