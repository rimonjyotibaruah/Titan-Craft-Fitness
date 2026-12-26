/**
 * Pure domain logic for Titan Craft Fitness trial signup, validation,
 * pass lookup, WhatsApp deep links, and CSV export.
 *
 * Kept framework-agnostic so it can be unit-tested directly with `node:test`.
 */

export type TrialSlot = 'Morning (5:30 AM – 11:00 AM)' | 'Evening (4:00 PM – 10:00 PM)';
export type LeadStatus = 'Active Trial' | 'Completed' | 'Joined';

export interface TrialLead {
  passId: string;
  fullName: string;
  phone: string; // normalized 10-digit Indian mobile number
  slot: TrialSlot;
  status: LeadStatus;
  createdAt: string; // ISO date string
  expiresAt: string; // ISO date string (7 days after creation)
  notes?: string;
}

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateFullName(raw: string): { valid: boolean; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters long.' };
  }
  if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
    return { valid: false, error: 'Please use letters and spaces only.' };
  }
  return { valid: true };
}

export function validateIndianPhone(raw: string): { valid: boolean; normalized: string; error?: string } {
  const normalized = normalizePhone(raw);
  if (!normalized) {
    return { valid: false, normalized, error: 'Please enter your 10-digit mobile number.' };
  }
  if (!INDIAN_PHONE_REGEX.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Enter a valid 10-digit Indian mobile number starting with 6–9.',
    };
  }
  return { valid: true, normalized };
}

export function generateOtp(randomFn: () => number = Math.random): string {
  const num = Math.floor(1000 + randomFn() * 9000);
  return String(num);
}

export function verifyOtp(expected: string, entered: string): { valid: boolean; error?: string } {
  const cleaned = entered.replace(/\D/g, '');
  if (cleaned.length !== 4) {
    return { valid: false, error: 'Please enter the 4-digit verification code.' };
  }
  if (cleaned !== expected) {
    return { valid: false, error: 'Incorrect code. Please check the demo OTP shown above.' };
  }
  return { valid: true };
}

export function generatePassId(
  existingIds: Iterable<string> = [],
  randomFn: () => number = Math.random,
): string {
  const used = new Set(Array.from(existingIds, (id) => id.toUpperCase()));
  for (let attempt = 0; attempt < 100; attempt++) {
    const code = Math.floor(1000 + randomFn() * 9000);
    const candidate = `TCF-${code}`;
    if (!used.has(candidate)) {
      return candidate;
    }
  }
  // Fallback using timestamp tail if space is saturated
  const fallback = String(Date.now()).slice(-4);
  return `TCF-${fallback}`;
}

export function computeExpiryDate(createdAtIso: string, durationDays = 7): string {
  const base = new Date(createdAtIso);
  base.setDate(base.getDate() + durationDays);
  return base.toISOString();
}

export function formatDisplayDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return 'Invalid date';
  }
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getDaysRemaining(expiresAtIso: string, now: Date = new Date()): number {
  const diffMs = new Date(expiresAtIso).getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export function isPassExpired(expiresAtIso: string, now: Date = new Date()): boolean {
  return new Date(expiresAtIso).getTime() < now.getTime();
}

export function findLeadByQuery(leads: TrialLead[], rawQuery: string): TrialLead | null {
  const query = rawQuery.trim();
  if (!query) return null;

  const upperQuery = query.toUpperCase();
  if (upperQuery.startsWith('TCF-')) {
    return leads.find((lead) => lead.passId.toUpperCase() === upperQuery) ?? null;
  }

  const normalized = normalizePhone(query);
  if (normalized.length === 10) {
    // Prefer the most recently created pass if multiple entries share a phone number
    const matches = leads
      .filter((lead) => lead.phone === normalized)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return matches[0] ?? null;
  }

  // Allow shorthand lookup of just the 4-digit code after TCF-
  if (/^\d{4}$/.test(query)) {
    return leads.find((lead) => lead.passId.toUpperCase() === `TCF-${query}`) ?? null;
  }

  return null;
}

export function buildGeneralWhatsAppUrl(whatsappNumber: string): string {
  const text =
    'Hi Titan Craft Fitness, I would like to know more about memberships and gym timings in Charaideo.';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildPlanWhatsAppUrl(
  whatsappNumber: string,
  planName: string,
  priceInr: number,
  admissionFeeNote?: string,
): string {
  const formattedPrice = `₹${priceInr.toLocaleString('en-IN')}`;
  const feeSuffix = admissionFeeNote ? ` (${admissionFeeNote})` : '';
  const text = `Hi Titan Craft Fitness, I'm interested in the ${planName} at ${formattedPrice}${feeSuffix}. Please share the joining details.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildPassConfirmWhatsAppUrl(whatsappNumber: string, lead: TrialLead): string {
  const text = `Hi Titan Craft Fitness, I have activated my 7-Day Free Trial Pass.\nPass ID: ${lead.passId}\nName: ${lead.fullName}\nPhone: ${lead.phone}\nPreferred Slot: ${lead.slot}\nValid Until: ${formatDisplayDate(lead.expiresAt)}`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildAdminWelcomeWhatsAppUrl(lead: TrialLead): string {
  const text = `Hello ${lead.fullName}, welcome to Titan Craft Fitness, Charaideo! Your 7-Day Free Trial Pass (${lead.passId}) is ready for the ${lead.slot} slot. Remember to bring clean indoor training shoes and a towel. Open Mon–Sat, 5:30 AM – 10:00 PM.`;
  return `https://wa.me/91${lead.phone}?text=${encodeURIComponent(text)}`;
}

function sanitizeCsvCell(value: string): string {
  const raw = String(value ?? '');
  // Guard against spreadsheet formula injection
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function buildLeadsCsv(leads: TrialLead[]): string {
  const header = ['Pass ID', 'Full Name', 'Phone', 'Preferred Slot', 'Status', 'Created Date', 'Expiry Date'];
  const rows = leads.map((lead) => [
    lead.passId,
    lead.fullName,
    `+91 ${lead.phone}`,
    lead.slot,
    lead.status,
    formatDisplayDate(lead.createdAt),
    formatDisplayDate(lead.expiresAt),
  ]);
  return [header, ...rows].map((row) => row.map(sanitizeCsvCell).join(',')).join('\n');
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
