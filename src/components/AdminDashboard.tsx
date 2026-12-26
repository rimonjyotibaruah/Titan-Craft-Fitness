import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { syncToGoogleSheets } from '../utils/storage';
import { BrandCrest } from './BrandCrest';
import {
  buildAdminWelcomeWhatsAppUrl,
  buildLeadsCsv,
  formatDisplayDate,
  type LeadStatus,
  type TrialLead,
} from '../utils/trialLogic';

interface AdminDashboardProps {
  leads: TrialLead[];
  onUpdateStatus: (passId: string, status: LeadStatus) => void;
  onExit: () => void;
}

type StatusFilter = 'All' | LeadStatus;

const FILTERS: StatusFilter[] = ['All', 'Active Trial', 'Completed', 'Joined'];

export function AdminDashboard({ leads, onUpdateStatus, onExit }: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const stats = useMemo(() => {
    const active = leads.filter((l) => l.status === 'Active Trial').length;
    const completed = leads.filter((l) => l.status === 'Completed').length;
    const joined = leads.filter((l) => l.status === 'Joined').length;
    return { total: leads.length, active, completed, joined };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        lead.passId.toLowerCase().includes(q) ||
        lead.fullName.toLowerCase().includes(q) ||
        lead.phone.includes(q) ||
        lead.slot.toLowerCase().includes(q)
      );
    });
  }, [leads, statusFilter, searchQuery]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === SITE_CONFIG.adminPasscode) {
      setAuthenticated(true);
      setAuthError(null);
      setPasscode('');
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const handleExportCsv = () => {
    const csv = buildLeadsCsv(filteredLeads);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `titan-craft-fitness-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSyncSheets = async () => {
    setSyncing(true);
    setSyncMessage(null);
    const result = await syncToGoogleSheets(leads);
    setSyncMessage(result.message);
    setSyncing(false);
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9F6] px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-[#E5E7EB] bg-white p-7 sm:p-8">
          <div className="flex items-center gap-3">
            <BrandCrest sizeClass="h-10 w-10" />
            <div>
              <h1 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0F172A]">
                Admin Dashboard
              </h1>
              <p className="text-xs text-[#475569]">Titan Craft Fitness · Charaideo</p>
            </div>
          </div>

          <form onSubmit={handleLogin} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-passcode" className="block text-sm font-medium text-[#0F172A]">
                Owner Passcode
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  id="admin-passcode"
                  type="password"
                  placeholder="Enter admin passcode"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (authError) setAuthError(null);
                  }}
                  aria-invalid={Boolean(authError)}
                  aria-describedby={authError ? 'admin-auth-error' : undefined}
                  className={`min-h-[46px] w-full rounded-lg border bg-[#FAF9F6] pl-10 pr-4 text-sm text-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 ${
                    authError
                      ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                      : 'border-[#CBD5E1] focus:border-[#0F172A] focus:ring-[#0F172A]/10'
                  }`}
                />
              </div>
              {authError && (
                <p id="admin-auth-error" role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                  {authError}
                </p>
              )}
              <p className="mt-2 text-xs text-[#64748B]">
                Demo passcode: <span className="font-semibold text-[#0F172A]">titancraft2026</span>
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              Unlock Dashboard
            </button>
          </form>

          <button
            type="button"
            onClick={onExit}
            className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Website</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 whitespace-nowrap">
            <BrandCrest sizeClass="h-8 w-8" />
            <span className="font-display text-xl font-bold uppercase tracking-tight text-[#0F172A]">
              Titan Craft Leads
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-3.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Website</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthenticated(false)}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F172A] px-3.5 text-xs font-semibold text-white hover:bg-[#1E293B]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Heading & Toolbar Actions */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
              Local Lead Tracker (localStorage)
            </p>
            <h1 className="font-display mt-1 text-3xl font-bold uppercase tracking-tight text-[#0F172A] sm:text-4xl">
              Trial Passes & Follow-Ups
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSyncSheets}
              disabled={syncing}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{syncing ? 'Syncing…' : 'Sync Google Sheets'}</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F172A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {syncMessage && (
          <div
            role="status"
            className="mt-4 rounded-lg border border-[#B45309]/30 bg-[#FEF3C7]/60 px-4 py-3 text-sm text-[#78350F]"
          >
            {syncMessage}
          </div>
        )}

        {/* KPI Strip */}
        <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
            <p className="text-xs font-medium text-[#475569]">Total Leads</p>
            <p className="font-display mt-1 text-3xl font-bold text-[#0F172A] tabular-nums">
              {stats.total}
            </p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
            <p className="text-xs font-medium text-[#475569]">Active Trials</p>
            <p className="font-display mt-1 text-3xl font-bold text-[#B45309] tabular-nums">
              {stats.active}
            </p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
            <p className="text-xs font-medium text-[#475569]">Completed</p>
            <p className="font-display mt-1 text-3xl font-bold text-[#475569] tabular-nums">
              {stats.completed}
            </p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
            <p className="text-xs font-medium text-[#475569]">Joined Members</p>
            <p className="font-display mt-1 text-3xl font-bold text-[#15803D] tabular-nums">
              {stats.joined}
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter leads by status"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E2E8F0]/70 p-1"
          >
            {FILTERS.map((item) => {
              const active = statusFilter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(item)}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search leads by name, phone, or Pass ID"
              placeholder="Search name, phone, TCF-..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[42px] w-full rounded-lg border border-[#CBD5E1] bg-white pl-9 pr-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10"
            />
          </div>
        </div>

        {/* Leads Table */}
        <div className="mt-5 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E5E7EB] text-left text-sm">
              <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#475569]">
                <tr>
                  <th scope="col" className="px-4 py-3.5">Pass ID</th>
                  <th scope="col" className="px-4 py-3.5">Name</th>
                  <th scope="col" className="px-4 py-3.5">Phone</th>
                  <th scope="col" className="px-4 py-3.5">Slot</th>
                  <th scope="col" className="px-4 py-3.5">Valid Until</th>
                  <th scope="col" className="px-4 py-3.5">Status</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-sm text-[#64748B]">
                      No leads match your current filter.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => {
                    const waUrl = buildAdminWelcomeWhatsAppUrl(lead);
                    const isCompleted = lead.status === 'Completed';
                    const nextToggleStatus: LeadStatus = isCompleted
                      ? 'Active Trial'
                      : 'Completed';

                    return (
                      <tr key={lead.passId} className="hover:bg-[#FAF9F6]">
                        <td className="whitespace-nowrap px-4 py-3.5 font-display text-base font-bold text-[#0F172A] tabular-nums">
                          {lead.passId}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-medium text-[#0F172A]">
                          {lead.fullName}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-[#475569] tabular-nums">
                          +91 {lead.phone}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-[#475569]">
                          {lead.slot.split(' ')[0]}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-[#475569] tabular-nums">
                          {formatDisplayDate(lead.expiresAt)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <label className="sr-only" htmlFor={`status-${lead.passId}`}>
                            Status for {lead.fullName}
                          </label>
                          <select
                            id={`status-${lead.passId}`}
                            value={lead.status}
                            onChange={(e) =>
                              onUpdateStatus(lead.passId, e.target.value as LeadStatus)
                            }
                            className={`rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold focus:border-[#0F172A] focus:outline-none ${
                              lead.status === 'Joined'
                                ? 'text-[#15803D]'
                                : lead.status === 'Active Trial'
                                  ? 'text-[#B45309]'
                                  : 'text-[#475569]'
                            }`}
                          >
                            <option value="Active Trial">Active Trial</option>
                            <option value="Completed">Completed</option>
                            <option value="Joined">Joined</option>
                          </select>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-right">
                          <div className="inline-flex items-center justify-end gap-2">
                            {lead.status !== 'Joined' && (
                              <button
                                type="button"
                                onClick={() => onUpdateStatus(lead.passId, nextToggleStatus)}
                                aria-label={
                                  isCompleted
                                    ? `Reopen trial for ${lead.fullName}`
                                    : `Mark trial complete for ${lead.fullName}`
                                }
                                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#F8FAFC]"
                              >
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{isCompleted ? 'Reopen' : 'Mark Complete'}</span>
                              </button>
                            )}

                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Message ${lead.fullName} on WhatsApp`}
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-md bg-[#16A34A] px-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>WhatsApp</span>
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
