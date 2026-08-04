import React, { useState } from 'react';
import { FAQ_DATA } from '../data/content';
import { Sparkles, Search, ChevronDown, HelpCircle, Lock, ShieldCheck } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'privacy' | 'experience' | 'travel' | 'styling'>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="relative w-full py-28 bg-[#090909] text-slate-100 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#B76E79]/15 border border-[#B76E79]/30 text-[#F8D9E0] text-xs font-semibold tracking-widest uppercase">
            <HelpCircle className="w-3.5 h-3.5 text-[#CFAF5A]" />
            <span>Clarifications & Guidance</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-gradient-rosegold">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Everything you need to know about our private appointments, discretion protocols, outstation travel, and prep.
          </p>

          {/* Search Input Bar */}
          <div className="relative max-w-lg mx-auto pt-4">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-7" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. privacy, wigs, travel, booking)..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-slate-900/90 border border-[#B76E79]/30 text-xs text-slate-200 focus:border-[#B76E79] outline-none shadow-xl"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'privacy', label: 'Privacy & Discretion' },
            { id: 'experience', label: 'Studio Experience' },
            { id: 'travel', label: 'Pan India Travel' },
            { id: 'styling', label: 'Prep & Outfits' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all shrink-0 ${
                selectedCategory === tab.id
                  ? "bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold shadow-md"
                  : "glass-panel text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 glass-panel rounded-2xl text-slate-400 text-xs">
              No matching questions found for "{searchQuery}". Feel free to ask our Private AI Stylist!
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="glass-panel rounded-2xl border border-[#B76E79]/20 hover:border-[#B76E79]/40 transition-all overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-serif-luxury text-base sm:text-lg font-semibold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B76E79] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-slate-800/60 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
