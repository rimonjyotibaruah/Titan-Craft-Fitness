import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { MEMBERSHIP_PLANS, SITE_CONFIG } from '../config/siteConfig';
import { buildPlanWhatsAppUrl, formatInr } from '../utils/trialLogic';

interface PricingSectionProps {
  onOpenTrial: () => void;
}

export function PricingSection({ onOpenTrial }: PricingSectionProps) {
  return (
    <section id="pricing" className="scroll-mt-16 border-b border-[#E5E7EB] bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#B45309]">Membership Fees (INR)</p>
          <h2 className="text-balance font-display mt-2 text-3xl font-bold uppercase tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
            Straightforward Pricing. Zero Surprises.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            All plans include full equipment access, changing room, clean toilets, RO drinking
            water, and dedicated parking. Start with a 7-day free trial before committing.
          </p>
        </div>

        {/* Prominent 7-Day Free Trial Banner */}
        <div className="mt-9 flex flex-col justify-between gap-6 rounded-xl border border-[#B45309]/30 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
              New Local Visitors · One-Time Pass
            </p>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0F172A] sm:text-3xl">
                7-Day Free Trial Pass
              </h3>
              <span className="font-display text-2xl font-bold text-[#B45309] tabular-nums sm:text-3xl">
                ₹0
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#475569]">
              Verify your mobile number to receive a digital <span className="font-medium text-[#0F172A]">TCF-XXXX</span> pass valid for 7 consecutive days across any morning or evening slot.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenTrial}
            className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
          >
            <span>Claim Free Trial</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* 4-Card Transparent Pricing Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MEMBERSHIP_PLANS.map((plan) => {
            const waUrl = buildPlanWhatsAppUrl(
              SITE_CONFIG.whatsappNumber,
              plan.name,
              plan.priceInr,
              plan.admissionFeeNote,
            );
            const isRecommended = Boolean(plan.recommended);

            return (
              <article
                key={plan.id}
                className={`flex flex-col rounded-xl border bg-white p-6 transition-colors ${
                  isRecommended
                    ? 'border-[#0F172A] ring-1 ring-[#0F172A]'
                    : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex min-h-[20px] items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#475569]">{plan.durationLabel}</span>
                  {plan.badge && (
                    <span
                      className={`font-semibold ${
                        isRecommended ? 'text-[#B45309]' : 'text-[#0F172A]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-2 text-2xl font-bold uppercase tracking-tight text-[#0F172A]">
                  {plan.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                    {formatInr(plan.priceInr)}
                  </span>
                  <span className="text-xs text-[#475569]">
                    {plan.id === 'monthly' ? '/ month' : 'total'}
                  </span>
                </div>

                <div className="mt-1.5 min-h-[36px] text-xs leading-snug">
                  {plan.admissionFeeNote ? (
                    <p className="font-medium text-[#B45309]">{plan.admissionFeeNote}</p>
                  ) : (
                    <p className="text-[#475569] tabular-nums">
                      Effective {formatInr(plan.monthlyEquivalentInr)}/mo
                      {plan.savingsText && (
                        <>
                          {' · '}
                          <span className="font-semibold text-[#15803D]">{plan.savingsText}</span>
                        </>
                      )}
                    </p>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{plan.description}</p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#E5E7EB] pt-5 text-sm text-[#334155]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-[#475569]">
          UPI and cash accepted at the front desk · One-time ₹1,000 admission fee applies only to the Monthly Plan for new members.
        </p>
      </div>
    </section>
  );
}
