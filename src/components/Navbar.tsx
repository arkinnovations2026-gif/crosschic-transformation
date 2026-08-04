import React, { useState, useEffect } from 'react';
import { ShieldCheck, MessageCircle, Calendar, Menu, X, ExternalLink, Sparkles, Lock } from 'lucide-react';
import { HERO_TEXT } from '../data/content';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenAIChat: () => void;
  onOpenPrivacyModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenAIChat, onOpenPrivacyModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Discreet Exit Safety Feature (Redirects immediately to Google News if clicked)
  const handleDiscreetExit = () => {
    window.location.replace("https://news.google.com");
  };

  const navLinks = [
    { label: "The Experience", href: "#experience" },
    { label: "Services", href: "#services" },
    { label: "Transformations", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Privacy & Security", href: "#security" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#090909]/85 backdrop-blur-xl border-b border-[#B76E79]/20 shadow-2xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="group flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B76E79] via-[#CFAF5A] to-[#9B535E] p-[1px] flex items-center justify-center shadow-lg shadow-[#B76E79]/20 transition-transform group-hover:scale-105">
            <div className="w-full h-full bg-[#090909] rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#F8D9E0]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif-luxury text-xl sm:text-2xl font-bold tracking-wider text-gradient-rosegold">
              CROSS CHIC
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#CFAF5A]/90 font-medium -mt-1">
              Transformation Studio
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-widest text-slate-300 hover:text-[#F8D9E0] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B76E79] hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Safety Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Discreet Safety Exit Button */}
          <button
            onClick={handleDiscreetExit}
            title="Quick Exit - Instantly redirect to neutral news page"
            className="px-2.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-slate-400 hover:text-white bg-slate-900/60 hover:bg-red-950/40 border border-slate-800 hover:border-red-900/50 transition-all flex items-center gap-1"
          >
            <Lock className="w-3 h-3 text-red-400" />
            <span className="hidden xl:inline">Discreet Exit</span>
          </button>

          {/* AI Concierge Chat Trigger */}
          <button
            onClick={onOpenAIChat}
            className="px-3 py-1.5 rounded-full text-xs font-medium text-[#F8D9E0] bg-[#B76E79]/15 hover:bg-[#B76E79]/30 border border-[#B76E79]/30 transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#CFAF5A] animate-pulse" />
            <span>AI Concierge</span>
          </button>

          {/* WhatsApp Direct */}
          <a
            href={`https://wa.me/${HERO_TEXT.whatsappNumber}?text=${encodeURIComponent(
              HERO_TEXT.discreetWhatsAppMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-[#F8D9E0] bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/30 transition-all"
            title="Chat Confidentially on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
          </a>

          {/* Book Appointment CTA */}
          <button
            onClick={onOpenBooking}
            className="px-5 py-2 rounded-full text-xs font-medium tracking-wider uppercase text-slate-950 bg-gradient-to-r from-[#F8D9E0] via-[#B76E79] to-[#CFAF5A] hover:brightness-110 shadow-lg shadow-[#B76E79]/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5 text-slate-950" />
            <span>Book Private Suite</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={handleDiscreetExit}
            className="p-2 rounded-full bg-slate-900 text-red-400 border border-slate-800 text-xs"
            title="Quick Exit"
          >
            <Lock className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#090909] text-slate-200 border border-[#B76E79]/30"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#090909]/95 backdrop-blur-2xl border-b border-[#B76E79]/30 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest text-slate-200 hover:text-[#F8D9E0] py-2 border-b border-slate-800/60"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAIChat();
              }}
              className="w-full py-2.5 rounded-xl text-xs font-medium text-[#F8D9E0] bg-[#B76E79]/20 border border-[#B76E79]/40 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#CFAF5A]" />
              <span>Ask Private AI Stylist</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-xl text-xs uppercase tracking-wider font-semibold text-slate-950 bg-gradient-to-r from-[#F8D9E0] via-[#B76E79] to-[#CFAF5A] flex items-center justify-center gap-2 shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Private Suite</span>
            </button>

            <a
              href={`https://wa.me/${HERO_TEXT.whatsappNumber}?text=${encodeURIComponent(
                HERO_TEXT.discreetWhatsAppMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl text-xs font-medium text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Discreet WhatsApp Chat</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
