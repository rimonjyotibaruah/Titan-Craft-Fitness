import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAdminWelcomeWhatsAppUrl,
  buildLeadsCsv,
  buildPlanWhatsAppUrl,
  computeExpiryDate,
  findLeadByQuery,
  generateOtp,
  generatePassId,
  normalizePhone,
  validateFullName,
  validateIndianPhone,
  verifyOtp,
  type TrialLead,
} from './trialLogic';

test('normalizePhone strips formatting and Indian country/trunk prefixes', () => {
  assert.equal(normalizePhone('+91 98765-43210'), '9876543210');
  assert.equal(normalizePhone('09876543210'), '9876543210');
  assert.equal(normalizePhone('98765 43210'), '9876543210');
});

test('validateIndianPhone accepts valid 10-digit numbers and rejects invalid ones', () => {
  assert.equal(validateIndianPhone('9876543210').valid, true);
  assert.equal(validateIndianPhone('6001234567').valid, true);
  assert.equal(validateIndianPhone('+91 8638233445').normalized, '8638233445');
  assert.equal(validateIndianPhone('5876543210').valid, false);
  assert.equal(validateIndianPhone('98765').valid, false);
  assert.equal(validateIndianPhone('').valid, false);
});

test('validateFullName handles empty, too-short, and valid names', () => {
  assert.equal(validateFullName('').valid, false);
  assert.equal(validateFullName('A').valid, false);
  assert.equal(validateFullName('Rimon Baruah').valid, true);
  assert.equal(validateFullName('A. K. Gogoi').valid, true);
  assert.equal(validateFullName('User123').valid, false);
});

test('generateOtp and verifyOtp produce and check 4-digit codes', () => {
  const code = generateOtp(() => 0.25);
  assert.match(code, /^\d{4}$/);
  assert.equal(verifyOtp(code, code).valid, true);
  assert.equal(verifyOtp(code, '0000').valid, false);
  assert.equal(verifyOtp(code, '12').valid, false);
});

test('generatePassId creates TCF-XXXX format and avoids existing collisions', () => {
  let calls = 0;
  const fakeRandom = () => {
    calls += 1;
    // First call produces 1000 (collision), second produces 5500
    return calls === 1 ? 0 : 0.5;
  };
  const id = generatePassId(['TCF-1000'], fakeRandom);
  assert.equal(id, 'TCF-5500');
  assert.match(id, /^TCF-\d{4}$/);
});

test('findLeadByQuery matches Pass ID, shorthand digits, and normalized phone', () => {
  const created = '2026-12-20T06:00:00.000Z';
  const leads: TrialLead[] = [
    {
      passId: 'TCF-4829',
      fullName: 'Rituraj Borgohain',
      phone: '9435011223',
      slot: 'Morning (5:30 AM – 11:00 AM)',
      status: 'Active Trial',
      createdAt: created,
      expiresAt: computeExpiryDate(created, 7),
    },
    {
      passId: 'TCF-5314',
      fullName: 'Pallabi Konwar',
      phone: '9854122334',
      slot: 'Evening (4:00 PM – 10:00 PM)',
      status: 'Joined',
      createdAt: created,
      expiresAt: computeExpiryDate(created, 7),
    },
  ];

  assert.equal(findLeadByQuery(leads, 'tcf-4829')?.fullName, 'Rituraj Borgohain');
  assert.equal(findLeadByQuery(leads, '4829')?.passId, 'TCF-4829');
  assert.equal(findLeadByQuery(leads, '+91 98541 22334')?.passId, 'TCF-5314');
  assert.equal(findLeadByQuery(leads, 'TCF-9999'), null);
  assert.equal(findLeadByQuery(leads, ''), null);
});

test('WhatsApp URL builders encode plan details and Indian phone properly', () => {
  const planUrl = buildPlanWhatsAppUrl('919876543210', '3-Month Plan', 4000);
  assert.ok(planUrl.startsWith('https://wa.me/919876543210?text='));
  assert.ok(decodeURIComponent(planUrl).includes('3-Month Plan'));
  assert.ok(decodeURIComponent(planUrl).includes('₹4,000'));

  const lead: TrialLead = {
    passId: 'TCF-4829',
    fullName: 'Rituraj Borgohain',
    phone: '9435011223',
    slot: 'Morning (5:30 AM – 11:00 AM)',
    status: 'Active Trial',
    createdAt: '2026-12-20T06:00:00.000Z',
    expiresAt: '2026-12-27T06:00:00.000Z',
  };
  const welcomeUrl = buildAdminWelcomeWhatsAppUrl(lead);
  assert.ok(welcomeUrl.startsWith('https://wa.me/919435011223?text='));
  assert.ok(decodeURIComponent(welcomeUrl).includes('TCF-4829'));
});

test('buildLeadsCsv escapes commas/quotes and neutralizes formula injection', () => {
  const leads: TrialLead[] = [
    {
      passId: 'TCF-1234',
      fullName: '=HYPERLINK("evil")',
      phone: '9876543210',
      slot: 'Morning (5:30 AM – 11:00 AM)',
      status: 'Active Trial',
      createdAt: '2026-12-20T06:00:00.000Z',
      expiresAt: '2026-12-27T06:00:00.000Z',
    },
  ];
  const csv = buildLeadsCsv(leads);
  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines[0].includes('"Pass ID"'));
  assert.ok(lines[1].includes(`"'=HYPERLINK(""evil"")"`));
  assert.ok(lines[1].includes(`"'+91 9876543210"`));
});
