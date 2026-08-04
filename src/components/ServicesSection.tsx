import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/content';
import { Sparkles, Clock, CheckCircle, ArrowRight, ShieldCheck, MapPin, HeartHandshake } from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'makeover' | 'styling' | 'consultation' | 'vip'>('all');

  const filteredServices = selectedCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === selectedCategory);

  return (
    <section id="services" className="relative w-full py-28 bg-[#090909] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#B76E79]/15 border border-[#B76E79]/30 text-[#F8D9E0] text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#CFAF5A]" />
            <span>Bespoke Makeover Offerings</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-gradient-rosegold">
            Tailored Transformation Services
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Every offering is conducted inside an isolated private suite or at your personal hotel location across India, with guaranteed 100% discretion and world-class artistry.
          </p>

          {/* Category Filter Pills */}
          <div className="flex justify-center gap-2 sm:gap-3 pt-6 flex-wrap">
            {[
              { id: 'all', label: 'All Offerings' },
              { id: 'vip', label: 'Royal & Pan-India VIP' },
              { id: 'makeover', label: 'Makeup & Facial' },
              { id: 'styling', label: 'Wigs & Wardrobe' },
              { id: 'consultation', label: 'Private Discovery' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold shadow-lg shadow-[#B76E79]/25"
                    : "glass-panel text-slate-400 hover:text-slate-200 border-slate-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative group border border-[#B76E79]/20 hover:border-[#B76E79]/50 shadow-xl"
            >
              {/* Optional Highlight Badge */}
              {service.badge && (
                <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-[10px] uppercase font-bold text-slate-950 shadow-lg">
                  {service.badge}
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#CFAF5A] uppercase tracking-widest mb-2">
                  <Clock className="w-3.5 h-3.5 text-[#B76E79]" />
                  <span>{service.duration}</span>
                </div>

                <h3 className="font-serif-luxury text-2xl font-bold text-white mb-1 group-hover:text-[#F8D9E0] transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-[#CFAF5A] font-medium mb-4">{service.subtitle}</p>

                <p className="text-xs text-slate-300 font-light leading-relaxed mb-6 border-b border-slate-800 pb-4">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-2.5 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-[#B76E79] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-slate-400 block">Pricing</span>
                  <span className="text-sm font-semibold text-[#F8D9E0]">{service.price}</span>
                </div>

                <button
                  onClick={() => onOpenBooking(service.title)}
                  className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-[#F8D9E0] via-[#B76E79] to-[#CFAF5A] hover:brightness-110 shadow-md transition-all flex items-center gap-1.5"
                >
                  <span>Book Private</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pan India Private Visits Special Highlight */}
        <div className="mt-16 glass-panel rounded-3xl p-8 sm:p-12 border border-[#B76E79]/40 bg-gradient-to-r from-[#090909] via-[#120f14] to-[#090909] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs text-[#CFAF5A] font-semibold uppercase tracking-widest">
              <MapPin className="w-4 h-4 text-[#B76E79]" />
              <span>Doorstep & Hotel Visits Nationwide</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
              Can't Visit Our Studio? We Travel To You Across India.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Our mobile transformation suite visits major Indian metros including Delhi, Mumbai, Bengaluru, Hyderabad, Kolkata, Chennai, Pune, and Ahmedabad. Unmarked luggage, total privacy, and complete equipment setup in your private hotel suite or home.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking("Pan India Private Hotel Visit")}
            className="shrink-0 px-8 py-4 rounded-full bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-xl transition-all"
          >
            Inquire Outstation Travel
          </button>
        </div>
      </div>
    </section>
  );
};
