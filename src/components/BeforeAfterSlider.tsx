import React, { useState, useRef, useCallback } from 'react';
import { SlidersHorizontal, Sparkles, Maximize2 } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title?: string;
  subtitle?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  title = "Facial Contouring & Feminine Styling",
  subtitle = "Interactive Before / After Showcase"
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  }, [handleMove]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  return (
    <div className="w-full space-y-3">
      {/* Title Header */}
      {(title || subtitle) && (
        <div className="flex justify-between items-end px-1">
          <div>
            <h4 className="text-base sm:text-lg font-serif-luxury font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#CFAF5A]" />
              <span>{title}</span>
            </h4>
            <p className="text-xs text-slate-400 font-light">{subtitle}</p>
          </div>
          <span className="text-[10px] text-[#B76E79] uppercase tracking-wider font-semibold hidden sm:inline-block">
            Drag Slider to Compare
          </span>
        </div>
      )}

      {/* Interactive Slider Container */}
      <div
        ref={containerRef}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative w-full h-[360px] sm:h-[450px] md:h-[500px] rounded-2xl overflow-hidden select-none border border-[#B76E79]/30 shadow-2xl bg-[#090909] cursor-ew-resize group"
      >
        {/* AFTER Image (Full Layer underneath) */}
        <img
          src={afterImage}
          alt="After Transformation"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />

        {/* AFTER Label Badge */}
        <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-[#090909]/80 backdrop-blur-md border border-[#B76E79]/50 text-xs font-bold text-[#F8D9E0] tracking-widest uppercase shadow-lg">
          After Makeover
        </div>

        {/* BEFORE Image (Clipped Layer on Top) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden z-10"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt="Before Transformation"
            className="absolute inset-0 h-full object-cover max-w-none"
            style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
            referrerPolicy="no-referrer"
          />
          {/* BEFORE Label Badge */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#090909]/80 backdrop-blur-md border border-slate-700 text-xs font-semibold text-slate-300 tracking-widest uppercase shadow-lg">
            Initial State
          </div>
        </div>

        {/* Vertical Divider Handle Line */}
        <div
          className="absolute inset-y-0 z-30 w-0.5 bg-gradient-to-b from-[#F8D9E0] via-[#B76E79] to-[#CFAF5A] shadow-[0_0_15px_rgba(183,110,121,0.8)] pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Handle Knob */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#090909] border-2 border-[#F8D9E0] flex items-center justify-center shadow-2xl text-[#B76E79] group-hover:scale-110 transition-transform">
            <SlidersHorizontal className="w-5 h-5 text-[#F8D9E0]" />
          </div>
        </div>
      </div>
    </div>
  );
};
