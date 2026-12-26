import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import {
  computeExpiryDate,
  generateOtp,
  generatePassId,
  validateFullName,
  validateIndianPhone,
  verifyOtp,
  type TrialLead,
  type TrialSlot,
} from '../utils/trialLogic';
import { TrialPassCard } from './TrialPassCard';

interface TrialModalProps {
  isOpen: boolean;
  existingLeads: TrialLead[];
  onClose: () => void;
  onPassCreated: (lead: TrialLead) => void;
  onViewInLookup: (passId: string) => void;
}

const SLOTS: TrialSlot[] = [
  'Morning (5:30 AM – 11:00 AM)',
  'Evening (4:00 PM – 10:00 PM)',
];

type ModalStep = 'details' | 'otp' | 'success';

export function TrialModal({
  isOpen,
  existingLeads,
  onClose,
  onPassCreated,
  onViewInLookup,
}: TrialModalProps) {
  const [step, setStep] = useState<ModalStep>('details');
  const [fullName, setFullName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [slot, setSlot] = useState<TrialSlot>(SLOTS[0]);
  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  // Simulated 4-digit OTP state
  // NOTE: Replace generateOtp() + demo banner below with a server-side SMS/WhatsApp OTP API in production.
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpNotice, setOtpNotice] = useState<string | null>(null);
  const [createdLead, setCreatedLead] = useState<TrialLead | null>(null);

  // Reset modal cleanly whenever opened fresh
  useEffect(() => {
    if (isOpen) {
      setStep('details');
      setNameError(null);
      setPhoneError(null);
      setOtpInput('');
      setOtpError(null);
      setOtpNotice(null);
      setCreatedLead(null);
    }
  }, [isOpen]);

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDetailsSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nameCheck = validateFullName(fullName);
    const phoneCheck = validateIndianPhone(phoneInput);

    setNameError(nameCheck.valid ? null : (nameCheck.error ?? 'Invalid name'));
    setPhoneError(phoneCheck.valid ? null : (phoneCheck.error ?? 'Invalid phone number'));

    if (!nameCheck.valid || !phoneCheck.valid) {
      return;
    }

    // Generate simulated 4-digit OTP code for verification step
    const code = generateOtp();
    setGeneratedOtp(code);
    setOtpInput('');
    setOtpError(null);
    setOtpNotice(`Demo verification code sent to +91 ${phoneCheck.normalized}: ${code}`);
    setStep('otp');
  };

  const handleResendOtp = () => {
    const code = generateOtp();
    setGeneratedOtp(code);
    setOtpInput('');
    setOtpError(null);
    const phoneCheck = validateIndianPhone(phoneInput);
    setOtpNotice(`New demo code sent to +91 ${phoneCheck.normalized}: ${code}`);
  };

  const handleOtpSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = verifyOtp(generatedOtp, otpInput);
    if (!check.valid) {
      setOtpError(check.error ?? 'Invalid verification code.');
      return;
    }

    const phoneCheck = validateIndianPhone(phoneInput);
    const createdAt = new Date().toISOString();
    const newLead: TrialLead = {
      passId: generatePassId(existingLeads.map((l) => l.passId)),
      fullName: fullName.trim(),
      phone: phoneCheck.normalized,
      slot,
      status: 'Active Trial',
      createdAt,
      expiresAt: computeExpiryDate(createdAt, 7),
    };

    setCreatedLead(newLead);
    onPassCreated(newLead);
    setStep('success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="trial-modal-title"
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-6 shadow-xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close trial signup dialog"
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#E2E8F0] hover:text-[#0F172A]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Step Indicator */}
        {step !== 'success' && (
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
            {step === 'details' ? 'Step 1 of 2 · Visitor Details' : 'Step 2 of 2 · Verify Mobile'}
          </p>
        )}

        <h2
          id="trial-modal-title"
          className="font-display mt-1 pr-8 text-3xl font-bold uppercase tracking-tight text-[#0F172A]"
        >
          {step === 'details'
            ? 'Claim Your 7-Day Free Trial'
            : step === 'otp'
              ? 'Enter 4-Digit Verification Code'
              : 'Your Trial Pass Is Active'}
        </h2>

        {/* STEP 1: Visitor Details Form */}
        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} noValidate className="mt-5 space-y-4">
            <p className="text-sm text-[#475569]">
              Available once per new local visitor in Charaideo, Assam. Zero payment needed.
            </p>

            <div>
              <label
                htmlFor="trial-full-name"
                className="block text-sm font-medium text-[#0F172A]"
              >
                Full Name
              </label>
              <input
                id="trial-full-name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Rimon Baruah"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (nameError) setNameError(null);
                }}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'trial-name-error' : undefined}
                className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${
                  nameError
                    ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                    : 'border-[#CBD5E1] focus:border-[#0F172A] focus:ring-[#0F172A]/10'
                }`}
              />
              {nameError && (
                <p id="trial-name-error" role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                  {nameError}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="trial-phone" className="block text-sm font-medium text-[#0F172A]">
                Indian Mobile Number
              </label>
              <div className="mt-1.5 flex">
                <span className="inline-flex items-center rounded-l-lg border border-r-0 border-[#CBD5E1] bg-[#F1F5F9] px-3 text-sm font-medium text-[#475569] tabular-nums">
                  +91
                </span>
                <input
                  id="trial-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="9876543210"
                  maxLength={12}
                  value={phoneInput}
                  onChange={(e) => {
                    setPhoneInput(e.target.value);
                    if (phoneError) setPhoneError(null);
                  }}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? 'trial-phone-error' : undefined}
                  className={`block min-h-[44px] w-full rounded-r-lg border bg-white px-3.5 text-sm text-[#0F172A] tabular-nums placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${
                    phoneError
                      ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                      : 'border-[#CBD5E1] focus:border-[#0F172A] focus:ring-[#0F172A]/10'
                  }`}
                />
              </div>
              {phoneError && (
                <p id="trial-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                  {phoneError}
                </p>
              )}
            </div>

            <fieldset>
              <legend className="block text-sm font-medium text-[#0F172A]">
                Preferred Training Slot
              </legend>
              <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                {SLOTS.map((option) => {
                  const active = slot === option;
                  return (
                    <label
                      key={option}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#0F172A] bg-white text-[#0F172A] ring-1 ring-[#0F172A]'
                          : 'border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0F172A]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="preferred-slot"
                        value={option}
                        checked={active}
                        onChange={() => setSlot(option)}
                        className="h-4 w-4 accent-[#0F172A]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <button
              type="submit"
              className="mt-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              Send Verification Code
            </button>
          </form>
        )}

        {/* STEP 2: Simulated OTP Verification */}
        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit} noValidate className="mt-5 space-y-4">
            {/* Simulated Demo Toast Banner */}
            <div
              role="status"
              data-testid="demo-otp-toast"
              className="flex items-start gap-2.5 rounded-lg border border-[#B45309]/35 bg-[#FEF3C7]/60 p-3.5 text-xs text-[#78350F]"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
              <div>
                <p className="font-semibold">Simulated SMS Preview (Demo Mode)</p>
                <p className="mt-0.5 tabular-nums">{otpNotice}</p>
              </div>
            </div>

            <div>
              <label htmlFor="trial-otp" className="block text-sm font-medium text-[#0F172A]">
                4-Digit OTP Code
              </label>
              <input
                id="trial-otp"
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="Enter 4-digit code"
                value={otpInput}
                onChange={(e) => {
                  setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                  if (otpError) setOtpError(null);
                }}
                aria-invalid={Boolean(otpError)}
                aria-describedby={otpError ? 'trial-otp-error' : undefined}
                className={`mt-1.5 block min-h-[50px] w-full rounded-lg border bg-white px-4 text-center font-display text-2xl font-bold tracking-[0.4em] text-[#0F172A] tabular-nums placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${
                  otpError
                    ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                    : 'border-[#CBD5E1] focus:border-[#0F172A] focus:ring-[#0F172A]/10'
                }`}
              />
              {otpError && (
                <p id="trial-otp-error" role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                  {otpError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => setStep('details')}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
              >
                Verify & Generate Pass
              </button>
            </div>

            <p className="text-center text-xs text-[#475569]">
              Didn’t see a code?{' '}
              <button
                type="button"
                onClick={handleResendOtp}
                className="cursor-pointer font-semibold text-[#B45309] underline underline-offset-2 hover:text-[#0F172A]"
              >
                Resend Demo OTP
              </button>
            </p>
          </form>
        )}

        {/* STEP 3: Generated Digital Trial Pass */}
        {step === 'success' && createdLead && (
          <div className="mt-4 space-y-5">
            <div className="flex items-center gap-2 text-sm font-medium text-[#15803D]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Pass saved to this device and ready for check-in.</span>
            </div>

            <TrialPassCard lead={createdLead} printableId="printable-trial-pass" />

            <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-4 text-xs">
              <button
                type="button"
                onClick={() => onViewInLookup(createdLead.passId)}
                className="cursor-pointer font-semibold text-[#0F172A] underline underline-offset-4 hover:text-[#B45309]"
              >
                View in Check My Pass
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-medium text-[#475569] hover:text-[#0F172A]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
