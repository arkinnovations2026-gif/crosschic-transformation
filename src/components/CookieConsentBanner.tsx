import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, X, Check, Settings } from 'lucide-react';

export const CookieConsentBanner: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  const [preferences, setPreferences] = useState({
    essential: true, // Always required
    analytics: false,
    sessionPersistence: true,
  });

  useEffect(() => {
    const consent = localStorage.getItem('cct_cookie_consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cct_cookie_consent', JSON.stringify({ essential: true, analytics: false, sessionPersistence: true }));
    setShowBanner(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cct_cookie_consent', JSON.stringify(preferences));
    setShowBanner(false);
    setShowPreferences(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 animate-in slide-in-from-bottom duration-500">
      <div className="glass-panel rounded-3xl p-6 border border-[#B76E79]/40 shadow-2xl space-y-4 bg-[#090909]/95 backdrop-blur-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-sm font-bold text-white">Privacy & Cookie Protections</h4>
              <p className="text-[10px] text-[#CFAF5A] uppercase tracking-wider font-medium">100% Confidential Guarantee</p>
            </div>
          </div>

          <button onClick={() => setShowBanner(false)} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-300 font-light leading-relaxed">
          We use minimal, privacy-first technical cookies strictly necessary to maintain encrypted appointment sessions. We <strong className="text-white">never sell, share, or track</strong> your identity across third-party networks.
        </p>

        {showPreferences && (
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 text-xs animate-in fade-in">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">Strictly Essential Cookies</span>
                <span className="text-[10px] text-slate-400">Required for secure appointment encryption</span>
              </div>
              <input type="checkbox" checked disabled className="accent-[#B76E79]" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">Session State Persistence</span>
                <span className="text-[10px] text-slate-400">Remembers your private inquiry key</span>
              </div>
              <input
                type="checkbox"
                checked={preferences.sessionPersistence}
                onChange={(e) => setPreferences({ ...preferences, sessionPersistence: e.target.checked })}
                className="accent-[#B76E79]"
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={handleAcceptAll}
            className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all"
          >
            Accept Essential Privacy
          </button>

          <button
            onClick={() => setShowPreferences(!showPreferences)}
            className="p-2.5 rounded-full bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
            title="Custom Preferences"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
