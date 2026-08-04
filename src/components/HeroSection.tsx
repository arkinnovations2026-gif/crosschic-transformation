import React from 'react';
import { Hero3DCanvas } from './Hero3DCanvas';
import { HERO_TEXT } from '../data/content';
import { ShieldCheck, MessageCircle, Calendar, ChevronDown, Sparkles, Lock, Star } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenAIChat: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking, onOpenAIChat }) => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#090909]">
      {/* 3D Mannequin & Interactive Studio Background Canvas */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <Hero3DCanvas />
      </div>

      {/* Hero Content Overlay Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center flex flex-col items-center justify-between min-h-[calc(100vh-8rem)]">
        
        {/* Top Confidentiality Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-[#B76E79]/40 text-[#F8D9E0] text-xs font-medium tracking-wide shadow-xl shimmer-badge mt-4">
          <ShieldCheck className="w-4 h-4 text-[#CFAF5A]" />
          <span>100% Private, Confidential & Discreet VIP Sanctuary</span>
          <Lock className="w-3 h-3 text-[#B76E79] ml-1" />
        </div>

        {/* Left Branding Rail (Artistic Flair Theme) */}
        <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-12 z-30 pointer-events-none">
          <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] uppercase letter-spacing-extra text-[#B76E79] opacity-60 font-mono tracking-[0.3em]">
            ESTABLISHED IN NEW DELHI • PAN INDIA VIP
          </div>
          <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-[#B76E79] to-transparent"></div>
        </div>

        {/* Central Headline Block */}
        <div className="max-w-4xl mx-auto my-auto py-6 sm:py-8">
          <p className="text-[#CFAF5A] font-cinzel text-xs sm:text-sm uppercase tracking-[0.35em] mb-4 font-semibold letter-spacing-extra">
            India's Premier Crossdressing Makeover Studio
          </p>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light italic leading-[1.1] tracking-tight text-gradient-rosegold drop-shadow-2xl mb-6">
            Become The <span className="text-[#F8D9E0] not-italic block sm:inline">Version</span> You've Always Dreamed Of
          </h1>

          <p className="text-slate-300 text-base sm:text-lg font-light max-w-2xl mx-auto leading-relaxed mb-8 opacity-90">
            {HERO_TEXT.subheading} Enter an exclusive luxury fashion sanctuary designed for total discretion, high-fashion artistry, and personal celebration.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto rose-gold-gradient px-8 py-4 rounded-full text-slate-950 text-xs sm:text-sm uppercase font-bold letter-spacing-extra hover:scale-105 transition-all shadow-2xl shadow-[#B76E79]/30 flex items-center justify-center gap-3 group"
            >
              <Calendar className="w-4 h-4 text-slate-950 group-hover:rotate-12 transition-transform" />
              <span>Book Transformation</span>
            </button>

            <a
              href={`https://wa.me/${HERO_TEXT.whatsappNumber}?text=${encodeURIComponent(
                HERO_TEXT.discreetWhatsAppMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto glass px-8 py-4 rounded-full text-white text-xs sm:text-sm uppercase font-medium letter-spacing-extra border border-white/20 hover:border-[#B76E79] transition-all flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Discreet WhatsApp</span>
            </a>

            <button
              onClick={onOpenAIChat}
              className="w-full sm:w-auto glass px-6 py-4 rounded-full text-[#F8D9E0] text-xs sm:text-sm uppercase font-medium letter-spacing-extra border border-[#B76E79]/40 hover:bg-[#B76E79]/20 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#CFAF5A]" />
              <span>AI Concierge</span>
            </button>
          </div>

          {/* Social Proof & Rating Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400 border-t border-slate-800/80 pt-6 max-w-lg mx-auto">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#CFAF5A] text-[#CFAF5A]" />
              ))}
              <span className="ml-2 font-medium text-slate-200">5.0 Rated VIP Experience</span>
            </div>
            <div className="hidden sm:block h-3 w-[1px] bg-slate-800" />
            <span className="text-[#F8D9E0]/90">500+ Verified Private Makeovers</span>
          </div>
        </div>

        {/* Bottom Privacy & Trust Bar (Artistic Flair Style) */}
        <div className="w-full max-w-5xl glass p-5 sm:p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 my-6 shadow-2xl border border-[#B76E79]/30">
          <div className="flex items-center gap-4 text-left">
            <div className="w-10 h-10 rounded-full bg-[#B76E79]/20 border border-[#B76E79]/40 flex items-center justify-center text-[#F8D9E0] shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#CFAF5A]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase letter-spacing-extra text-[#B76E79] font-bold">Confidentiality First</span>
              <span className="text-xs font-light text-slate-300 opacity-80">Discreet billing, private studio suites, and NDA-protected sessions.</span>
            </div>
          </div>

          <div className="flex gap-8 sm:gap-12">
            <div className="text-center">
              <div className="text-sm font-semibold text-white">100%</div>
              <div className="text-[9px] uppercase opacity-60 tracking-widest text-[#F8D9E0]">Private</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-white">PAN INDIA</div>
              <div className="text-[9px] uppercase opacity-60 tracking-widest text-[#F8D9E0]">Visits</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-white">CERTIFIED</div>
              <div className="text-[9px] uppercase opacity-60 tracking-widest text-[#F8D9E0]">Experts</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-black/50 px-4 py-2 rounded-full border border-[#B76E79]/30 shrink-0">
            <Lock className="w-3.5 h-3.5 text-[#B76E79]" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#F8D9E0]">Secure Booking</span>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="flex flex-col items-center gap-2 text-slate-400 hover:text-[#F8D9E0] transition-colors cursor-pointer mb-2">
          <a href="#experience" className="flex flex-col items-center gap-1 group">
            <span className="text-[10px] uppercase tracking-[0.3em] font-light text-slate-400 group-hover:text-[#F8D9E0] transition-colors">
              Explore The Journey
            </span>
            <ChevronDown className="w-4 h-4 text-[#B76E79] animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
