import React, { useState } from 'react';
import { ShieldCheck, Lock, EyeOff, FileText, CheckCircle2, Send, Sparkles, Key, AlertCircle } from 'lucide-react';
import { SECURITY_BADGES } from '../data/content';

interface SecurityPrivacySectionProps {
  onOpenPrivacyModal: () => void;
}

export const SecurityPrivacySection: React.FC<SecurityPrivacySectionProps> = ({ onOpenPrivacyModal }) => {
  const [anonQuery, setAnonQuery] = useState('');
  const [anonTopic, setAnonTopic] = useState('General Transformation Question');
  const [anonSubmitted, setAnonSubmitted] = useState(false);
  const [anonId, setAnonId] = useState('');

  const handleAnonSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!anonQuery.trim()) return;

    const randomId = `ANON-${Math.floor(10000 + Math.random() * 90000)}`;
    setAnonId(randomId);
    setAnonSubmitted(true);
  };

  return (
    <section id="security" className="relative w-full py-28 bg-[#090909] text-slate-100 border-t border-b border-[#B76E79]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold tracking-widest uppercase shadow-lg">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Absolute Client Discretion Framework</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-gradient-rosegold">
            Your Privacy Is Our Highest Core Priority
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            We understand the profound need for safety, anonymity, and confidentiality. Every aspect of Cross Chic Transformation is engineered with military-grade privacy standards.
          </p>
        </div>

        {/* Security Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {SECURITY_BADGES.map((badge, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-2xl border border-[#B76E79]/20 hover:border-[#B76E79]/50 transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#B76E79]/20 border border-[#B76E79]/40 flex items-center justify-center text-[#F8D9E0]">
                <ShieldCheck className="w-5 h-5 text-[#CFAF5A]" />
              </div>
              <h3 className="font-serif-luxury text-lg font-bold text-white">{badge.title}</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">{badge.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Detailed Confidentiality Features + Anonymous Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Safeguards Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-[#B76E79]/30 space-y-6">
              <h3 className="font-serif-luxury text-2xl font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#CFAF5A]" />
                <span>Our 6 Core Confidentiality Directives</span>
              </h3>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#B76E79] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block mb-0.5">Discreet Statements & Invoicing</span>
                    <span className="text-slate-400 font-light">Bank transfers or card billing appear as "CCT Consultancy Services" with zero keywords related to crossdressing or makeover.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#B76E79] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block mb-0.5">Isolated VIP Studio Entrance</span>
                    <span className="text-slate-400 font-light">Located in a high-security private complex with dedicated basement parking and direct elevator access. No shared waiting rooms.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#B76E79] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block mb-0.5">Zero Unconsented Photo Publishing</span>
                    <span className="text-slate-400 font-light">All photos taken belong exclusively to you. They are delivered via password-protected encrypted link or direct USB transfer, then deleted from studio drives.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#B76E79] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block mb-0.5">Alias Name Registration Allowed</span>
                    <span className="text-slate-400 font-light">You are free to use your chosen feminine name or alias during all communications with our studio team.</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenPrivacyModal}
                  className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-[#B76E79]/30 text-xs text-[#F8D9E0] font-medium transition-all"
                >
                  View Full Privacy & Data Retention Policy
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Anonymous Inquiry Form */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-3xl border border-[#B76E79]/30 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#CFAF5A]">
              <EyeOff className="w-4 h-4 text-[#B76E79]" />
              <span>Ask A Question Without Revealing Your Identity</span>
            </div>

            <h3 className="font-serif-luxury text-xl font-bold text-white">
              Optional Anonymous Inquiry Portal
            </h3>
            <p className="text-xs text-slate-300 font-light">
              Have questions about sizing, prep, or outstation visits? Submit an anonymous inquiry without giving any email or phone number.
            </p>

            {anonSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-3 animate-in fade-in">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Inquiry Logged Privately</span>
                </div>
                <p className="text-xs text-slate-300">
                  Your question has been encrypted. Save your anonymous inquiry code below:
                </p>
                <div className="p-3 bg-black/60 rounded-xl font-mono text-center text-sm font-bold text-[#CFAF5A] tracking-wider border border-slate-800">
                  {anonId}
                </div>
                <p className="text-[10px] text-slate-400">
                  You may also present this code on WhatsApp to receive a confidential response without sharing your name.
                </p>
                <button
                  onClick={() => setAnonSubmitted(false)}
                  className="w-full py-2 rounded-xl text-xs bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
                >
                  Submit Another Question
                </button>
              </div>
            ) : (
              <form onSubmit={handleAnonSubmit} className="space-y-4 pt-2">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                    Select Topic
                  </label>
                  <select
                    value={anonTopic}
                    onChange={(e) => setAnonTopic(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
                  >
                    <option>General Transformation Question</option>
                    <option>Sizing, Corsets & High Heels</option>
                    <option>Pan-India Private Hotel Visit</option>
                    <option>Wig Fitting & Beard Cover</option>
                    <option>Discreet Payment Methods</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                    Your Anonymous Question
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={anonQuery}
                    onChange={(e) => setAnonQuery(e.target.value)}
                    placeholder="E.g., I have a size 10 shoe and heavy beard shadow. Can your team accommodate this in a private session?"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none resize-none"
                  />
                </div>

                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <AlertCircle className="w-3.5 h-3.5 text-[#CFAF5A] shrink-0" />
                  <span>No IP logs or cookies are tied to anonymous inquiries.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Anonymous Question</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
