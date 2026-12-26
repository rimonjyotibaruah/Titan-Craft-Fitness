import { useEffect, useState, type FormEvent } from 'react';
import { Search } from 'lucide-react';
import { findLeadByQuery, type TrialLead } from '../utils/trialLogic';
import { TrialPassCard } from './TrialPassCard';

interface PassLookupSectionProps {
  leads: TrialLead[];
  highlightedPassId?: string | null;
  onOpenTrial: () => void;
}

export function PassLookupSection({
  leads,
  highlightedPassId,
  onOpenTrial,
}: PassLookupSectionProps) {
  const [query, setQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrialLead | null>(null);
  const [searched, setSearched] = useState(false);

  // When a pass is freshly created and user jumps to #my-pass, populate it automatically
  useEffect(() => {
    if (!highlightedPassId) return;
    const match = findLeadByQuery(leads, highlightedPassId);
    if (match) {
      setQuery(match.passId);
      setResult(match);
      setSearched(true);
      setError(null);
    }
  }, [highlightedPassId, leads]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setError('Enter your 10-digit mobile number or Pass ID (e.g. TCF-4829).');
      setResult(null);
      setSearched(false);
      return;
    }
    setError(null);
    setSearched(true);
    setResult(findLeadByQuery(leads, trimmed));
  };

  return (
    <section id="my-pass" className="scroll-mt-16 border-b border-[#E5E7EB] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Lookup form */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#B45309]">Returning Trial Visitors</p>
            <h2 className="text-balance font-display mt-2 text-3xl font-bold uppercase tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
              Check My Trial Pass
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[#475569]">
              Already claimed your 7-day free trial? Enter your 10-digit mobile number or Pass ID
              to view your active pass status and expiry date.
            </p>

            <form onSubmit={handleSearch} noValidate className="mt-6 space-y-3">
              <label htmlFor="lookup-query" className="block text-sm font-medium text-[#0F172A]">
                Mobile Number or Pass ID
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="lookup-query"
                  type="text"
                  placeholder="e.g. TCF-4829 or 9435011223"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (error) setError(null);
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'lookup-error' : undefined}
                  className={`min-h-[48px] flex-1 rounded-lg border bg-[#FAF9F6] px-4 text-sm text-[#0F172A] tabular-nums placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 ${
                    error
                      ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                      : 'border-[#CBD5E1] focus:border-[#0F172A] focus:ring-[#0F172A]/10'
                  }`}
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F172A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
                >
                  <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Find My Pass</span>
                </button>
              </div>
              {error && (
                <p id="lookup-error" role="alert" className="text-xs font-medium text-[#DC2626]">
                  {error}
                </p>
              )}
              <p className="text-xs text-[#64748B]">
                Sample active pass ID:{' '}
                <button
                  type="button"
                  onClick={() => {
                    setQuery('TCF-4829');
                    setError(null);
                    setSearched(true);
                    setResult(findLeadByQuery(leads, 'TCF-4829'));
                  }}
                  className="cursor-pointer font-semibold text-[#0F172A] underline underline-offset-2 tabular-nums hover:text-[#B45309]"
                >
                  TCF-4829
                </button>
              </p>
            </form>
          </div>

          {/* Right: Lookup Result */}
          <div className="lg:col-span-6">
            {result ? (
              <TrialPassCard lead={result} printableId={undefined} />
            ) : searched ? (
              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-8 text-center">
                <h3 className="font-display text-2xl font-bold uppercase text-[#0F172A]">
                  No Matching Pass Found
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  We couldn’t locate a pass for <span className="font-medium text-[#0F172A]">{query}</span> on this device. Double-check the number or claim a new 7-day free trial.
                </p>
                <button
                  type="button"
                  onClick={onOpenTrial}
                  className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
                >
                  Claim 7-Day Free Trial
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#FAF9F6] p-8">
                <p className="font-display text-xl font-bold uppercase text-[#0F172A]">
                  Instant Digital Check-In
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                  <li>Valid for 7 consecutive days from activation.</li>
                  <li>Choose Morning (5:30 AM – 11:00 AM) or Evening (4:00 PM – 10:00 PM).</li>
                  <li>Confirm your slot directly on WhatsApp after verifying.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
