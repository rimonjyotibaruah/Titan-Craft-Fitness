import { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { FacilitiesSection } from './components/FacilitiesSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PassLookupSection } from './components/PassLookupSection';
import { PricingSection } from './components/PricingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { TrialModal } from './components/TrialModal';
import { loadLeads, updateLeadStatus, upsertLead } from './utils/storage';
import type { LeadStatus, TrialLead } from './utils/trialLogic';

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/admin' ||
    window.location.hash === '#/admin' ||
    window.location.hash === '#admin'
  );
}

export default function App() {
  const [leads, setLeads] = useState<TrialLead[]>(() => loadLeads());
  const [isAdminView, setIsAdminView] = useState<boolean>(() => isAdminPath());
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [highlightedPassId, setHighlightedPassId] = useState<string | null>(null);

  // Sync admin view when user uses browser back/forward or navigates to #admin / /admin
  useEffect(() => {
    const syncRoute = () => {
      setIsAdminView(isAdminPath());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const openAdmin = () => {
    window.location.hash = '#/admin';
    setIsAdminView(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const exitAdmin = () => {
    if (window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
    } else {
      window.location.hash = '';
    }
    setIsAdminView(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePassCreated = (lead: TrialLead) => {
    const updated = upsertLead(lead);
    setLeads(updated);
    setHighlightedPassId(lead.passId);
  };

  const handleStatusChange = (passId: string, status: LeadStatus) => {
    const updated = updateLeadStatus(passId, status);
    setLeads(updated);
  };

  const handleViewInLookup = (passId: string) => {
    setHighlightedPassId(passId);
    setIsTrialModalOpen(false);
    const el = document.getElementById('my-pass');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isAdminView) {
    return (
      <AdminDashboard
        leads={leads}
        onUpdateStatus={handleStatusChange}
        onExit={exitAdmin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      <Navbar onOpenTrial={() => setIsTrialModalOpen(true)} />

      <main>
        <HeroSection onOpenTrial={() => setIsTrialModalOpen(true)} />
        <FacilitiesSection />
        <PricingSection onOpenTrial={() => setIsTrialModalOpen(true)} />
        <PassLookupSection
          leads={leads}
          highlightedPassId={highlightedPassId}
          onOpenTrial={() => setIsTrialModalOpen(true)}
        />
        <ReviewsSection />
      </main>

      <FooterSection
        onOpenAdmin={openAdmin}
        onOpenTrial={() => setIsTrialModalOpen(true)}
      />

      <TrialModal
        isOpen={isTrialModalOpen}
        existingLeads={leads}
        onClose={() => setIsTrialModalOpen(false)}
        onPassCreated={handlePassCreated}
        onViewInLookup={handleViewInLookup}
      />
    </div>
  );
}
