import { SITE_CONFIG } from '../config/siteConfig';
import { computeExpiryDate, type LeadStatus, type TrialLead } from './trialLogic';

const STORAGE_KEY = 'titan_craft_fitness_leads_v1';

/**
 * Deterministic initial seed records so the Admin Dashboard and `#my-pass`
 * lookup work immediately for evaluation and owner demos.
 */
function buildSeedLeads(): TrialLead[] {
  const now = new Date();
  const daysAgo = (days: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() - days);
    return d.toISOString();
  };

  const c1 = daysAgo(1);
  const c2 = daysAgo(3);
  const c3 = daysAgo(9);
  const c4 = daysAgo(12);

  return [
    {
      passId: 'TCF-4829',
      fullName: 'Rituraj Borgohain',
      phone: '9435011223',
      slot: 'Morning (5:30 AM – 11:00 AM)',
      status: 'Active Trial',
      createdAt: c1,
      expiresAt: computeExpiryDate(c1),
    },
    {
      passId: 'TCF-5314',
      fullName: 'Pallabi Konwar',
      phone: '9854122334',
      slot: 'Evening (4:00 PM – 10:00 PM)',
      status: 'Active Trial',
      createdAt: c2,
      expiresAt: computeExpiryDate(c2),
    },
    {
      passId: 'TCF-2906',
      fullName: 'Hrishikesh Das',
      phone: '8638233445',
      slot: 'Morning (5:30 AM – 11:00 AM)',
      status: 'Joined',
      createdAt: c3,
      expiresAt: computeExpiryDate(c3),
    },
    {
      passId: 'TCF-7142',
      fullName: 'Nandita Moran',
      phone: '7002344556',
      slot: 'Evening (4:00 PM – 10:00 PM)',
      status: 'Completed',
      createdAt: c4,
      expiresAt: computeExpiryDate(c4),
    },
  ];
}

export function loadLeads(): TrialLead[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeds = buildSeedLeads();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
      return seeds;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return buildSeedLeads();
    }
    return parsed as TrialLead[];
  } catch {
    return buildSeedLeads();
  }
}

export function saveLeads(leads: TrialLead[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function upsertLead(newLead: TrialLead): TrialLead[] {
  const existing = loadLeads();
  const next = [newLead, ...existing.filter((item) => item.passId !== newLead.passId)];
  saveLeads(next);
  return next;
}

export function updateLeadStatus(passId: string, status: LeadStatus): TrialLead[] {
  const existing = loadLeads();
  const next = existing.map((item) => (item.passId === passId ? { ...item, status } : item));
  saveLeads(next);
  return next;
}

export interface SheetSyncResult {
  synced: boolean;
  message: string;
  count: number;
}

/**
 * Placeholder Google Sheets sync helper.
 *
 * OWNER SETUP INSTRUCTIONS:
 * 1. Create a Google Sheet with columns: Pass ID | Name | Phone | Slot | Status | Created | Expires
 * 2. Open Extensions -> Apps Script, deploy a `doPost(e)` handler as a Web App ("Anyone" access).
 * 3. Paste the Web App URL into `SITE_CONFIG.googleAppsScriptWebhookUrl` in `src/config/siteConfig.ts`.
 */
export async function syncToGoogleSheets(leads: TrialLead[]): Promise<SheetSyncResult> {
  const webhookUrl = SITE_CONFIG.googleAppsScriptWebhookUrl.trim();

  if (!webhookUrl) {
    // Simulate quick confirmation while webhook URL is not configured yet
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      synced: false,
      count: leads.length,
      message:
        'Webhook URL not configured yet. Add your Google Apps Script URL in src/config/siteConfig.ts to push these ' +
        leads.length +
        ' leads live to Google Sheets.',
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        gym: SITE_CONFIG.brandName,
        exportedAt: new Date().toISOString(),
        leads,
      }),
    });

    if (!response.ok) {
      return {
        synced: false,
        count: 0,
        message: `Google Sheets endpoint returned HTTP ${response.status}. Check your Apps Script deployment.`,
      };
    }

    return {
      synced: true,
      count: leads.length,
      message: `Synced ${leads.length} lead records to Google Sheets.`,
    };
  } catch {
    return {
      synced: false,
      count: 0,
      message: 'Network error while reaching the Google Apps Script webhook URL.',
    };
  }
}
