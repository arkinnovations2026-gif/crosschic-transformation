import React, { useState } from 'react';
import { Sparkles, ShieldCheck, Lock, MessageCircle, Instagram, Mail, Phone, MapPin, X } from 'lucide-react';
import { HERO_TEXT } from '../data/content';

interface FooterProps {
  onOpenPrivacyModal: (policyType?: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacyModal, onOpenBooking }) => {
  return (
    <footer className="relative w-full bg-[#060608] text-slate-400 py-16 border-t border-[#B76E79]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#B76E79] to-[#CFAF5A] p-[1px]">
                <div className="w-full h-full bg-[#090909] rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#F8D9E0]" />
                </div>
              </div>
              <span className="font-serif-luxury text-xl font-bold text-gradient-rosegold tracking-wider">
                CROSS CHIC
              </span>
            </div>

            <p className="text-xs font-light text-slate-400 leading-relaxed">
              India's premier luxury private crossdressing makeover studio. High-fashion showroom elegance, bespoke artistry, and 100% guaranteed discretion.
            </p>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-[#B76E79]/30 text-[10px] text-[#CFAF5A]">
              <Lock className="w-3 h-3 text-[#B76E79]" />
              <span>100% Encrypted & Confidential</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-sm font-semibold text-white uppercase tracking-wider">The Experience</h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#experience" className="hover:text-[#F8D9E0] transition-colors">Cinematic Story</a></li>
              <li><a href="#services" className="hover:text-[#F8D9E0] transition-colors">Complete Makeover</a></li>
              <li><a href="#gallery" className="hover:text-[#F8D9E0] transition-colors">Transformation Reveal</a></li>
              <li><a href="#services" className="hover:text-[#F8D9E0] transition-colors">Pan-India Private Visits</a></li>
            </ul>
          </div>

          {/* Privacy & Legal Policies */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-sm font-semibold text-white uppercase tracking-wider">Confidentiality Safeguards</h4>
            <ul className="space-y-2 text-xs font-light">
              <li>
                <button onClick={() => onOpenPrivacyModal("privacy")} className="hover:text-[#F8D9E0] transition-colors text-left">
                  100% Privacy & Data Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPrivacyModal("terms")} className="hover:text-[#F8D9E0] transition-colors text-left">
                  Terms of Service & NDA Options
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPrivacyModal("refund")} className="hover:text-[#F8D9E0] transition-colors text-left">
                  Discreet Deposit & Refund Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPrivacyModal("security")} className="hover:text-[#F8D9E0] transition-colors text-left">
                  Zero Photo Publishing Guarantee
                </button>
              </li>
            </ul>
          </div>

          {/* Discreet Studio Locations */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-sm font-semibold text-white uppercase tracking-wider">Discreet Studio Network</h4>
            <div className="space-y-2 text-xs font-light text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B76E79]" />
                <span>Delhi NCR • Mumbai • Bengaluru</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#CFAF5A]" />
                <span>concierge@crosschictransformation.com</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://wa.me/${HERO_TEXT.whatsappNumber}?text=${encodeURIComponent(
                  HERO_TEXT.discreetWhatsAppMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-emerald-950/80 text-emerald-400 hover:bg-emerald-900 border border-emerald-500/30 transition-all"
                title="WhatsApp Direct"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-slate-900 text-pink-400 hover:bg-slate-800 border border-slate-700 transition-all"
                title="Private Instagram Showcase"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Cross Chic Transformation Studio. All Rights Reserved. Private & Confidential.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => onOpenPrivacyModal("privacy")} className="hover:text-slate-300">Privacy Policy</button>
            <button onClick={() => onOpenPrivacyModal("terms")} className="hover:text-slate-300">Terms</button>
            <button onClick={() => onOpenPrivacyModal("refund")} className="hover:text-slate-300">Refunds</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
