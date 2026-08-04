import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Eye, Lock, ArrowRight, CheckCircle2, ChevronRight, Layers, Camera, Wand2 } from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { GALLERY_ITEMS } from '../data/content';

interface ScrollStoryProps {
  onOpenBooking: () => void;
  onOpenAIChat: () => void;
}

export const ScrollStory: React.FC<ScrollStoryProps> = ({ onOpenBooking, onOpenAIChat }) => {
  const [activeScene, setActiveScene] = useState(1);
  const [lightsOn, setLightsOn] = useState(false);
  const [wardrobeOpen, setWardrobeOpen] = useState(false);

  // Scene triggers on click or tab view
  const scenes = [
    { id: 1, name: "Scene 1: The Sanctuary", title: "Dark Room to Glowing Vanity", desc: "You arrive at our confidential VIP suite. Soft mirror lights slowly illuminate the room." },
    { id: 2, name: "Scene 2: Couture Wardrobe", title: "The Wardrobe Opens", desc: "Silk evening gowns, traditional royal sarees, and tailored cocktail silhouettes await." },
    { id: 3, name: "Scene 3: Feminine Accessories", title: "Lipsticks, Heels & Sparkles", desc: "Pro airbrush cosmetics, lace-front wigs, body corsetry, and sparkling jewelry floating around you." },
    { id: 4, name: "Scene 4: The Reveal", title: "Transformation Magic", desc: "Mirror reveal: Look upon the woman you were always meant to be." }
  ];

  useEffect(() => {
    if (activeScene >= 1) {
      setTimeout(() => setLightsOn(true), 300);
    }
    if (activeScene >= 2) {
      setTimeout(() => setWardrobeOpen(true), 400);
    }
  }, [activeScene]);

  return (
    <section id="experience" className="relative w-full py-28 bg-[#090909] text-slate-100 overflow-hidden border-t border-b border-[#B76E79]/20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#B76E79]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#CFAF5A]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/15 border border-[#B76E79]/30 text-[#F8D9E0] text-xs font-semibold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#CFAF5A]" />
            <span>Cinematic Transformation Story</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-gradient-rosegold mb-4">
            Step Into Your Private Sanctuary
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Every step of your transformation is designed like an exclusive film set. Explore the four acts of your metamorphosis below.
          </p>

          {/* Interactive Scene Controller Nav */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 mt-8 flex-wrap">
            {scenes.map((scene) => (
              <button
                key={scene.id}
                onClick={() => setActiveScene(scene.id)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all ${
                  activeScene === scene.id
                    ? "bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold shadow-lg shadow-[#B76E79]/30"
                    : "glass-panel text-slate-400 hover:text-white hover:border-[#B76E79]/40"
                }`}
              >
                Act 0{scene.id}
              </button>
            ))}
          </div>
        </div>

        {/* Scene Canvas Showcase */}
        <div className="relative glass-panel rounded-3xl p-6 sm:p-12 border border-[#B76E79]/30 shadow-2xl overflow-hidden min-h-[520px] flex flex-col justify-between">
          
          {/* Act 1: Dark Room to Glowing Lights */}
          {activeScene === 1 && (
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center animate-in fade-in duration-700">
              <div className="space-y-6">
                <span className="text-[#CFAF5A] font-cinzel text-xs uppercase tracking-[0.3em]">Act I • Arrival & Discretion</span>
                <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white">
                  Dark Room. Mirror Lights Slowly Turn On.
                </h3>
                <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                  You step through a discreet private entrance into an isolated, temperature-controlled vanity suite. The room starts softly dimmed in warm velvet tone until the Hollywood vanity mirror lights gently illuminate your private space.
                </p>
                
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex items-center gap-2 text-[#F8D9E0]">
                    <CheckCircle2 className="w-4 h-4 text-[#CFAF5A]" />
                    <span>Private Underground Elevator & Unmarked Suite Access</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#F8D9E0]">
                    <CheckCircle2 className="w-4 h-4 text-[#CFAF5A]" />
                    <span>Gentle Skin Hydration & Face Prep Consultation</span>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button
                    onClick={() => setActiveScene(2)}
                    className="px-6 py-3 rounded-full bg-[#B76E79]/20 hover:bg-[#B76E79]/40 border border-[#B76E79]/40 text-xs uppercase tracking-wider font-semibold text-[#F8D9E0] flex items-center gap-2 transition-all"
                  >
                    <span>Proceed to Wardrobe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Mirror Visual */}
              <div className="relative rounded-2xl overflow-hidden border border-[#B76E79]/30 shadow-2xl h-80 sm:h-96 flex items-center justify-center bg-[#0d0d12]">
                <img
                  src="/src/assets/images/studio_vanity_mirror_1785854674947.jpg"
                  alt="Vanity Mirror Room"
                  className={`w-full h-full object-cover transition-all duration-1000 ${
                    lightsOn ? "brightness-100 contrast-105 blur-0" : "brightness-40 contrast-90 blur-sm"
                  }`}
                  referrerPolicy="no-referrer"
                />
                
                {/* Glowing Hollywood Mirror Bulbs overlay */}
                <div className={`absolute inset-4 rounded-xl border-2 transition-all duration-1000 pointer-events-none ${
                  lightsOn ? "border-[#F8D9E0]/60 shadow-[0_0_50px_rgba(248,217,224,0.4)]" : "border-slate-800"
                }`}>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#090909]/80 border border-[#B76E79]/40 text-[10px] text-[#CFAF5A] uppercase tracking-widest">
                    {lightsOn ? "Studio Lights Active • 5600K Vanity Glow" : "Tap Scene 1 to Light Mirror"}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Act 2: Wardrobe Opens */}
          {activeScene === 2 && (
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center animate-in fade-in duration-700">
              <div className="space-y-6">
                <span className="text-[#CFAF5A] font-cinzel text-xs uppercase tracking-[0.3em]">Act II • High Fashion Wardrobe</span>
                <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white">
                  The Wardrobe Doors Glide Open.
                </h3>
                <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                  Row upon row of exquisite couture evening gowns, silk sarees, waist-cinching corsetry, and tailored cocktail dresses appear under warm golden spotlights. Touch the fabrics, choose your silhouette, and feel the excitement build.
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-[#B76E79]/20">
                    <span className="text-[#CFAF5A] font-semibold block mb-1">Evening Gowns</span>
                    <span className="text-slate-400">Sequined, Velvet, Satin Silk</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-[#B76E79]/20">
                    <span className="text-[#CFAF5A] font-semibold block mb-1">Royal Saree Drapes</span>
                    <span className="text-slate-400">Kanjivaram, Banarasi, Georgette</span>
                  </div>
                </div>

                <div className="pt-2 flex gap-4">
                  <button
                    onClick={() => setActiveScene(3)}
                    className="px-6 py-3 rounded-full bg-[#B76E79]/20 hover:bg-[#B76E79]/40 border border-[#B76E79]/40 text-xs uppercase tracking-wider font-semibold text-[#F8D9E0] flex items-center gap-2 transition-all"
                  >
                    <span>Proceed to Accessories</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Wardrobe Visual Display */}
              <div className="relative rounded-2xl overflow-hidden border border-[#B76E79]/30 shadow-2xl h-80 sm:h-96 group">
                <img
                  src="/src/assets/images/hero_mannequin_gown_1785854664237.jpg"
                  alt="Wardrobe Gown"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#090909]/80 backdrop-blur-md border border-[#B76E79]/30">
                  <span className="text-xs text-[#F8D9E0] font-medium block">Couture Fitting Suite</span>
                  <span className="text-[10px] text-slate-400">Custom corsetry & breast form contouring tailored to your frame</span>
                </div>
              </div>
            </div>
          )}

          {/* Act 3: Lipsticks, Heels, Jewelry */}
          {activeScene === 3 && (
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center animate-in fade-in duration-700">
              <div className="space-y-6">
                <span className="text-[#CFAF5A] font-cinzel text-xs uppercase tracking-[0.3em]">Act III • Artistry & Accessories</span>
                <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white">
                  Lipsticks, Heels & Sculpted Hair.
                </h3>
                <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                  Our master makeup artist applies beard-shadow color correction, HD airbrush foundation, and high-shine lip gloss. Lace-front wigs are custom-plucked and heat-styled to melt seamlessly into your hairline.
                </p>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-[#B76E79]/20">
                    <Wand2 className="w-5 h-5 text-[#B76E79] mx-auto mb-1" />
                    <span className="text-slate-300 font-medium">HD Makeup</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-[#B76E79]/20">
                    <Sparkles className="w-5 h-5 text-[#CFAF5A] mx-auto mb-1" />
                    <span className="text-slate-300 font-medium">Lace Wigs</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-[#B76E79]/20">
                    <Layers className="w-5 h-5 text-[#F8D9E0] mx-auto mb-1" />
                    <span className="text-slate-300 font-medium">Heel Walking</span>
                  </div>
                </div>

                <div className="pt-2 flex gap-4">
                  <button
                    onClick={() => setActiveScene(4)}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 text-xs uppercase tracking-wider font-bold flex items-center gap-2 shadow-lg transition-all"
                  >
                    <span>View Mirror Reveal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Floating Accessories Card */}
              <div className="relative rounded-2xl overflow-hidden border border-[#B76E79]/30 glass-panel p-6 flex flex-col justify-between h-80 sm:h-96">
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <span className="text-xs text-[#CFAF5A] uppercase tracking-wider font-semibold">Luxury Cosmetic Brands Used</span>
                    <span className="text-[10px] text-slate-400">100% Dermatologist Approved</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    Dior Beauty • Charlotte Tilbury • MAC Pro • Anastasia Beverly Hills • Huda Beauty Pro • Kryolan Dermacolor
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-[#B76E79]/20 to-[#CFAF5A]/10 border border-[#B76E79]/30">
                  <span className="text-xs font-semibold text-[#F8D9E0] block mb-1">Custom Wig Fitting included</span>
                  <span className="text-[11px] text-slate-300">Natural hairline plucked, bleached, & styled to suit your exact head structure.</span>
                </div>
              </div>
            </div>
          )}

          {/* Act 4: The Transformation Reveal */}
          {activeScene === 4 && (
            <div className="relative z-10 space-y-8 animate-in fade-in duration-700">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-[#CFAF5A] font-cinzel text-xs uppercase tracking-[0.3em]">Act IV • The Grand Reveal</span>
                <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white">
                  Meet The Woman You've Always Dreamed Of
                </h3>
                <p className="text-slate-300 text-sm font-light">
                  Drag the interactive slider below to witness a sample of our high-fashion transformation artistry.
                </p>
              </div>

              {/* Before / After Slider Component */}
              <div className="max-w-3xl mx-auto">
                <BeforeAfterSlider
                  beforeImage={GALLERY_ITEMS[0].beforeImage}
                  afterImage={GALLERY_ITEMS[0].afterImage}
                  title="Royal Evening Gown Metamorphosis"
                  subtitle="Complete HD Facial Contouring & Lace Wig Sculpting"
                />
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <button
                  onClick={onOpenBooking}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#F8D9E0] via-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold text-xs uppercase tracking-widest shadow-2xl hover:brightness-110 transition-all flex items-center gap-2"
                >
                  <span>Begin Your Private Journey</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Footer Navigation Bar inside Scene Box */}
          <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>Act 0{activeScene} of 04</span>
            <div className="flex gap-2">
              <button
                disabled={activeScene === 1}
                onClick={() => setActiveScene(Math.max(1, activeScene - 1))}
                className="px-3 py-1 rounded bg-slate-900 hover:bg-slate-800 disabled:opacity-40 transition-all"
              >
                Previous
              </button>
              <button
                disabled={activeScene === 4}
                onClick={() => setActiveScene(Math.min(4, activeScene + 1))}
                className="px-3 py-1 rounded bg-[#B76E79]/20 text-[#F8D9E0] hover:bg-[#B76E79]/40 disabled:opacity-40 transition-all"
              >
                Next Act
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
