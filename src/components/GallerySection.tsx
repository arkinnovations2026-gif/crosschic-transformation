import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/content';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { Sparkles, Eye, EyeOff, ZoomIn, Lock, MapPin, ShieldCheck, X } from 'lucide-react';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'evening' | 'casual' | 'diva' | 'bridal'>('all');
  const [blurPrivacy, setBlurPrivacy] = useState(false);
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="relative w-full py-28 bg-[#090909] text-slate-100 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="text-center md:text-left space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/15 border border-[#B76E79]/30 text-[#F8D9E0] text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#CFAF5A]" />
              <span>Verified Makeover Showcase</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-gradient-rosegold">
              Transformation Gallery
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-light max-w-xl">
              Real, verified transformation results. All photos featured here are shared with explicit, signed client consent.
            </p>
          </div>

          {/* Privacy Blur Control */}
          <button
            onClick={() => setBlurPrivacy(!blurPrivacy)}
            className="px-4 py-2 rounded-full glass-panel border border-[#B76E79]/30 text-xs text-[#F8D9E0] flex items-center gap-2 hover:bg-[#B76E79]/20 transition-all shrink-0"
          >
            {blurPrivacy ? <Eye className="w-4 h-4 text-[#CFAF5A]" /> : <EyeOff className="w-4 h-4 text-[#B76E79]" />}
            <span>{blurPrivacy ? "Disable Privacy Blur" : "Enable Privacy Blur Mode"}</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center md:justify-start gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'all', label: 'All Styles' },
            { id: 'evening', label: 'Evening Elegance' },
            { id: 'diva', label: 'Glamour Diva' },
            { id: 'bridal', label: 'Royal Bridal' },
            { id: 'casual', label: 'Daytime Chic' },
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="glass-panel rounded-3xl p-6 border border-[#B76E79]/20 space-y-4 hover:border-[#B76E79]/50 transition-all shadow-xl group"
            >
              {/* Interactive Before/After Comparison */}
              <div className={`transition-all duration-500 ${blurPrivacy ? "filter blur-md" : ""}`}>
                <BeforeAfterSlider
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  title={item.title}
                  subtitle={`${item.location} • Confidential Consent On File`}
                />
              </div>

              {/* Item Info Footer */}
              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="text-xs text-slate-300 font-light leading-snug">{item.description}</p>
                  <span className="text-[10px] text-[#CFAF5A] flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-[#B76E79]" />
                    <span>{item.location}</span>
                  </span>
                </div>

                <button
                  onClick={() => setActiveLightboxItem(item)}
                  className="p-2.5 rounded-full bg-slate-900/80 hover:bg-[#B76E79]/30 text-slate-200 border border-slate-700 hover:border-[#B76E79] transition-all"
                  title="Expand Full Screen View"
                >
                  <ZoomIn className="w-4 h-4 text-[#F8D9E0]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Privacy Assurance Banner */}
        <div className="mt-12 p-4 rounded-2xl glass-panel border border-[#B76E79]/30 flex items-center gap-3 text-xs text-slate-300 justify-center text-center">
          <ShieldCheck className="w-5 h-5 text-[#CFAF5A] shrink-0" />
          <span>Notice: We hold an absolute 100% zero-tolerance privacy agreement. Unconsented publishing is strictly prohibited.</span>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center animate-in fade-in duration-300">
          <div className="relative max-w-4xl w-full bg-[#090909] rounded-3xl p-6 border border-[#B76E79]/40 space-y-4">
            <button
              onClick={() => setActiveLightboxItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-900 text-slate-200 hover:text-white border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif-luxury text-2xl font-bold text-gradient-rosegold pr-10">
              {activeLightboxItem.title}
            </h3>

            <div className="rounded-2xl overflow-hidden border border-[#B76E79]/30 max-h-[70vh]">
              <img
                src={activeLightboxItem.afterImage}
                alt={activeLightboxItem.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-xs text-slate-300 font-light">{activeLightboxItem.description}</p>
          </div>
        </div>
      )}
    </section>
  );
};
