import React from 'react';
import { TESTIMONIALS_DATA } from '../data/content';
import { Star, ShieldCheck, Quote, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="relative w-full py-28 bg-[#090909] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#B76E79]/15 border border-[#B76E79]/30 text-[#F8D9E0] text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#CFAF5A]" />
            <span>Anonymous & Verified Experiences</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-gradient-rosegold">
            Reflections From Our Guests
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Every testimonial is shared under strict alias protection with explicit written consent from our valued clients across India.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="glass-panel glass-panel-hover rounded-3xl p-8 border border-[#B76E79]/20 flex flex-col justify-between relative group hover:border-[#B76E79]/50 shadow-xl"
            >
              <Quote className="w-8 h-8 text-[#B76E79]/30 absolute top-6 right-6 pointer-events-none group-hover:text-[#B76E79]/50 transition-colors" />

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#CFAF5A] text-[#CFAF5A]" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-slate-200 font-light italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-6 border-t border-slate-800/80 mt-6 space-y-2 relative z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif-luxury text-base font-bold text-white">{t.alias}</h3>
                    <span className="text-[10px] text-[#CFAF5A] font-medium">{t.location}</span>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[10px] font-medium">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    <span>Verified</span>
                  </span>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1">
                  <span>{t.serviceUsed}</span>
                  <span>{t.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
