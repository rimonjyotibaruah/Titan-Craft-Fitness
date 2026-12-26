import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildGeneralWhatsAppUrl } from '../utils/trialLogic';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenTrial: () => void;
}

const TRUST_ITEMS = [
  { label: '4.9/5 Local Rating', detail: '148 Charaideo members' },
  { label: 'RO Water & Parking', detail: 'Two-wheeler & car bays' },
  { label: 'Zero Hidden Fees', detail: 'Published INR pricing' },
  { label: 'Mon–Sat Schedule', detail: '5:30 AM – 10:00 PM · Sun Closed' },
];

export function HeroSection({ onOpenTrial }: HeroSectionProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl(SITE_CONFIG.whatsappNumber);

  return (
    <section id="top" className="border-b border-[#E5E7EB] bg-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
        {/* Balanced 2-column split editorial hero */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#B45309]">
              Charaideo, Assam · Open Monday – Saturday
            </p>

            <h1 className="text-balance font-display mt-3 text-[clamp(2.85rem,5vw,4.25rem)] font-bold uppercase leading-[0.98] tracking-tight text-[#0F172A]">
              Craft Your Strength in Charaideo.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Serious strength racks, open cardio floor, and practical coaching without noisy clutter.
              Train Monday to Saturday, 5:30 AM – 10:00 PM, with clean changing rooms, sanitized
              toilets, RO drinking water, and dedicated parking.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenTrial}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
              >
                <span>Start 7-Day Free Trial</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <p className="mt-4 text-xs text-[#475569]">
              One-time 7-day trial pass (₹0) for new local visitors · No card required
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
              <ResilientImage
                src={SITE_CONFIG.images.hero.src}
                alt={SITE_CONFIG.images.hero.alt}
                loading="eager"
                fallbackLabel="Titan Craft Fitness Floor"
                className="aspect-[16/10] w-full object-cover lg:h-full lg:min-h-[410px]"
              />
            </div>
          </div>
        </div>

        {/* Full-width trust strip below the hero split */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#E5E7EB] pt-7 md:grid-cols-4 lg:mt-12">
          {TRUST_ITEMS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-display text-lg font-bold uppercase tracking-tight text-[#0F172A] tabular-nums">
                {item.label}
              </span>
              <span className="mt-0.5 text-sm text-[#475569]">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
