import { SITE_CONFIG } from '../config/siteConfig';

interface BrandCrestProps {
  sizeClass?: string;
  invertBox?: boolean;
}

/**
 * Crops the owner-provided logo artwork cleanly onto the geometric navy & gold
 * TC emblem so small wordmark text doesn't duplicate next to our display heading.
 */
export function BrandCrest({ sizeClass = 'h-9 w-9', invertBox = false }: BrandCrestProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${sizeClass} ${
        invertBox ? 'rounded-md bg-white' : ''
      }`}
      aria-hidden="true"
    >
      <img
        src={SITE_CONFIG.logoUrl}
        alt=""
        className={`h-[195%] w-[195%] max-w-none -translate-y-[-14%] object-contain object-center ${
          invertBox ? '' : 'mix-blend-multiply'
        }`}
      />
    </span>
  );
}
