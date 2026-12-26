import { Lock, MapPin, MessageCircle } from 'lucide-react';
import { CORE_AMENITIES, SITE_CONFIG } from '../config/siteConfig';
import { buildGeneralWhatsAppUrl } from '../utils/trialLogic';
import { BrandCrest } from './BrandCrest';

interface FooterSectionProps {
  onOpenAdmin: () => void;
  onOpenTrial: () => void;
}

export function FooterSection({ onOpenAdmin, onOpenTrial }: FooterSectionProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl(SITE_CONFIG.whatsappNumber);

  return (
    <footer className="bg-[#0F172A] text-[#E2E8F0]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Location */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandCrest sizeClass="h-10 w-10" invertBox />
              <span className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              {SITE_CONFIG.addressLine}. Strength training, cardio conditioning, and personal
              coaching built around cleanliness and disciplined routines.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp {SITE_CONFIG.displayPhone}</span>
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/45 hover:bg-white/5"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Timings */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
              Gym Timings
            </h3>
            <dl className="mt-3 space-y-2 text-sm text-[#CBD5E1] tabular-nums">
              <div>
                <dt className="font-medium text-white">Monday – Saturday</dt>
                <dd>5:30 AM – 10:00 PM</dd>
              </div>
              <div>
                <dt className="font-medium text-white">Sunday</dt>
                <dd className="text-[#F59E0B]">Closed</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={onOpenTrial}
              className="mt-5 cursor-pointer text-sm font-semibold text-[#FBBF24] underline underline-offset-4 transition-colors hover:text-white"
            >
              Claim 7-Day Free Trial
            </button>
          </div>

          {/* Amenities & Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
              Amenities Included
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-[#CBD5E1] sm:grid-cols-2">
              {CORE_AMENITIES.map((item) => (
                <li key={item.id}>{item.label}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-sm text-[#94A3B8]">
              <a href="#facilities" className="hover:text-white">
                Facilities
              </a>
              <a href="#pricing" className="hover:text-white">
                Pricing
              </a>
              <a href="#my-pass" className="hover:text-white">
                Check My Pass
              </a>
              <a href="#reviews" className="hover:text-white">
                Reviews
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Titan Craft Fitness, Charaideo, Assam. All rights reserved.</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Admin Dashboard</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
