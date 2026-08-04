import React, { useState } from 'react';
import { X, ShieldCheck, Lock, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose, initialTab = 'privacy' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl p-4 sm:p-8 flex items-center justify-center overflow-y-auto animate-in fade-in duration-300">
      <div className="relative max-w-3xl w-full bg-[#090909] rounded-3xl border border-[#B76E79]/40 p-6 sm:p-10 shadow-2xl my-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#CFAF5A]" />
            <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white">
              Confidentiality & Policy Governance
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Policy Navigation Tabs */}
        <div className="flex gap-2 border-b border-slate-800/80 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'privacy', label: '100% Privacy Policy' },
            { id: 'data', label: 'Data Retention & Photos' },
            { id: 'terms', label: 'Terms & NDA' },
            { id: 'refund', label: 'Refunds & Invoices' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#B76E79] text-slate-950 font-bold'
                  : 'glass-panel text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Body */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h4 className="text-base font-serif-luxury font-bold text-[#F8D9E0]">
                Absolute Client Privacy Guarantee
              </h4>
              <p>
                Cross Chic Transformation operates under a strict, uncompromised privacy policy designed specifically for crossdressing, transgender, and gender-exploration clients in India and globally.
              </p>
              <ul className="space-y-2 list-disc pl-5 text-slate-300">
                <li><strong className="text-white">Strict Anonymity:</strong> You are never required to provide your legal name to our styling staff. Alias names are welcomed and respected throughout your visit.</li>
                <li><strong className="text-white">Private Appointments Only:</strong> No drop-ins or unscheduled visitors are ever permitted inside our studio. Studio entrances are separated by minimum 45-minute buffer intervals.</li>
                <li><strong className="text-white">Discreet Communications:</strong> All emails and WhatsApp notifications are sent from discreet generic titles without sensitive keywords.</li>
              </ul>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="space-y-4">
              <h4 className="text-base font-serif-luxury font-bold text-[#F8D9E0]">
                Data Retention & Zero Unconsented Photo Policy
              </h4>
              <p>
                Your personal imagery belongs 100% to you.
              </p>
              <div className="p-4 rounded-xl bg-slate-900 border border-[#B76E79]/30 space-y-2">
                <span className="text-xs font-semibold text-[#CFAF5A] block">Zero Publishing Agreement</span>
                <p className="text-xs text-slate-300">
                  We NEVER post, display, or distribute any photos or videos taken during your transformation session on social media, websites, or promotional materials unless you explicitly sign a separate physical model consent release form.
                </p>
              </div>
              <p>
                Photos taken during editorial photography sessions are delivered via password-encrypted self-destructing links or loaded directly to your private USB drive, after which they are permanently deleted from studio devices within 7 days.
              </p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h4 className="text-base font-serif-luxury font-bold text-[#F8D9E0]">
                Terms of Service & Mutual Respect
              </h4>
              <p>
                Cross Chic Transformation is a professional, high-fashion makeover, styling, and photography studio. We maintain zero tolerance for non-consensual behavior or disrespect toward our staff.
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li>Non-Disclosure Agreements (NDAs) are available upon request prior to your session.</li>
                <li>Our artists strictly adhere to professional aesthetic boundaries.</li>
                <li>Studio hygiene and sanitized cosmetics are strictly enforced before every client.</li>
              </ul>
            </div>
          )}

          {activeTab === 'refund' && (
            <div className="space-y-4">
              <h4 className="text-base font-serif-luxury font-bold text-[#F8D9E0]">
                Discreet Payments & Rescheduling Policy
              </h4>
              <p>
                All financial transactions are handled with complete discretion.
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li><strong className="text-white">Statement Description:</strong> Bank transfers and card entries appear as "CCT Management Services" or "Consulting Solutions".</li>
                <li><strong className="text-white">Rescheduling:</strong> Appointments may be rescheduled free of charge up to 48 hours prior to your slot.</li>
                <li><strong className="text-white">Pan-India Travel Deposits:</strong> Outstation hotel visits require a 50% non-refundable advance deposit to secure travel itineraries.</li>
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110"
          >
            I Understand & Agree
          </button>
        </div>
      </div>
    </div>
  );
};
