import { Download, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandCrest } from './BrandCrest';
import {
  buildPassConfirmWhatsAppUrl,
  formatDisplayDate,
  getDaysRemaining,
  isPassExpired,
  type TrialLead,
} from '../utils/trialLogic';

interface TrialPassCardProps {
  lead: TrialLead;
  printableId?: string;
}

export function TrialPassCard({ lead, printableId }: TrialPassCardProps) {
  const expired = lead.status === 'Active Trial' && isPassExpired(lead.expiresAt);
  const daysLeft = getDaysRemaining(lead.expiresAt);
  const confirmUrl = buildPassConfirmWhatsAppUrl(SITE_CONFIG.whatsappNumber, lead);

  const statusText =
    lead.status === 'Joined'
      ? 'Converted to Member'
      : lead.status === 'Completed'
        ? 'Trial Completed'
        : expired
          ? 'Trial Expired'
          : `Active Trial · ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left`;

  const statusColor =
    lead.status === 'Joined'
      ? 'text-[#15803D]'
      : lead.status === 'Completed' || expired
        ? 'text-[#64748B]'
        : 'text-[#B45309]';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      <div
        id={printableId}
        className="overflow-hidden rounded-xl border border-[#0F172A] bg-white"
      >
        {/* Dark Navy Pass Header */}
        <div className="flex items-center justify-between gap-4 bg-[#0F172A] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BrandCrest sizeClass="h-9 w-9" invertBox />
            <div>
              <p className="font-display text-lg font-bold uppercase leading-none tracking-tight">
                {SITE_CONFIG.brandName}
              </p>
              <p className="mt-0.5 text-[11px] text-[#CBD5E1]">7-Day Free Trial Pass · ₹0</p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Pass ID</p>
            <p className="font-display text-2xl font-bold leading-none text-[#FBBF24] tabular-nums">
              {lead.passId}
            </p>
          </div>
        </div>

        {/* Pass Body */}
        <div className="p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E7EB] pb-4">
            <div>
              <p className="text-xs text-[#64748B]">Member Name</p>
              <p className="mt-0.5 text-lg font-semibold text-[#0F172A]">{lead.fullName}</p>
            </div>
            <p className={`text-xs font-semibold ${statusColor}`}>{statusText}</p>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-4 text-sm tabular-nums">
            <div>
              <dt className="text-xs text-[#64748B]">Mobile Number</dt>
              <dd className="mt-0.5 font-medium text-[#0F172A]">+91 {lead.phone}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Preferred Slot</dt>
              <dd className="mt-0.5 font-medium text-[#0F172A]">{lead.slot.split(' ')[0]}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Issued On</dt>
              <dd className="mt-0.5 font-medium text-[#0F172A]">
                {formatDisplayDate(lead.createdAt)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Valid Until</dt>
              <dd className="mt-0.5 font-medium text-[#0F172A]">
                {formatDisplayDate(lead.expiresAt)}
              </dd>
            </div>
          </dl>

          <p className="mt-4 border-t border-[#F1F5F9] pt-3 text-xs leading-relaxed text-[#475569]">
            Show this Pass ID at the reception desk in {SITE_CONFIG.locationShort}. Open Monday –
            Saturday, 5:30 AM – 10:00 PM (Closed Sundays). Bring clean indoor shoes and a towel.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <a
          href={confirmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Confirm on WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#F8FAFC]"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Save / Print Pass</span>
        </button>
      </div>
    </div>
  );
}
