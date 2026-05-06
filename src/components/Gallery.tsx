import React, { useState, useRef, useEffect } from 'react';
import { SectionLabel, GoldItalic } from './Common';

interface GalleryItemProps {
  title: string;
  subtitle: string;
  beforeBg: string;
  afterBg: string;
  key?: React.Key;
}

const DragRevealItem = ({ title, subtitle, beforeBg, afterBg }: GalleryItemProps) => {
  const [revealPct, setRevealPct] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setRevealPct(pct);
  };

  const onMouseDown = () => (isDragging.current = true);
  const onMouseUp = () => (isDragging.current = false);
  const onMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
  const onTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

  useEffect(() => {
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('touchend', onMouseUp);
    return () => {
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchend', onMouseUp);
    };
  }, []);

  return (
    <div className="reveal bg-white rounded-xl overflow-hidden shadow-md flex flex-col group">
      <div 
        ref={containerRef}
        className="relative w-full h-[340px] cursor-col-resize select-none overflow-hidden"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onTouchStart={onMouseDown}
        onTouchMove={onTouchMove}
      >
        {/* Before Layer */}
        <div className="absolute inset-0 bg-navy" style={{ background: beforeBg }}>
          <span className="absolute top-3 left-3 bg-navy text-white rounded-full px-3 py-1 font-sans font-semibold text-[10px] uppercase tracking-wider z-10">
            BEFORE
          </span>
        </div>

        {/* After Layer */}
        <div 
          className="absolute inset-0 bg-navy-light overflow-hidden" 
          style={{ 
            background: afterBg,
            clipPath: `inset(0 0 0 ${revealPct}%)`,
            zIndex: 5
          }}
        >
          <span className="absolute top-3 right-3 bg-gold text-navy rounded-full px-3 py-1 font-sans font-semibold text-[10px] uppercase tracking-wider">
            AFTER
          </span>
        </div>

        {/* Divider Line */}
        <div 
          className="absolute top-0 bottom-0 w-[2px] bg-white/80 z-[11]"
          style={{ left: `${revealPct}%` }}
        />

        {/* Handle */}
        <div 
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[38px] h-[38px] bg-gold rounded-full shadow-lg z-[12] flex items-center justify-center text-white text-lg"
          style={{ left: `${revealPct}%` }}
        >
          ↔
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="font-serif font-bold text-[17px] text-navy mb-1">{title}</h3>
        <span className="font-sans font-medium text-[11px] text-gold uppercase tracking-[0.1em]">{subtitle}</span>
      </div>
    </div>
  );
};

export const GalleryTeaserHome = ({ onFullGallery }: { onFullGallery: () => void }) => {
  const items = [
    { title: "Smile Makeover with Veneers", subtitle: "LAMINATES & VENEERS", beforeBg: "linear-gradient(135deg, #0d1f3c, #0a1830)", afterBg: "linear-gradient(135deg, #1a3a5c, #152e4a)" },
    { title: "Single-Visit Implant Restoration", subtitle: "DENTAL IMPLANTS", beforeBg: "linear-gradient(135deg, #0d1f3c, #0a1830)", afterBg: "linear-gradient(135deg, #1a3a5c, #152e4a)" },
    { title: "Aligner-led Smile Correction", subtitle: "ORTHODONTICS", beforeBg: "linear-gradient(135deg, #0d1f3c, #0a1830)", afterBg: "linear-gradient(135deg, #1a3a5c, #152e4a)" },
    { title: "Whitening Transformation", subtitle: "TEETH WHITENING", beforeBg: "linear-gradient(135deg, #0d1f3c, #0a1830)", afterBg: "linear-gradient(135deg, #1a3a5c, #152e4a)" }
  ];

  return (
    <section className="bg-cream py-[100px] px-[60px]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6 reveal">
          <div>
            <SectionLabel>SMILE GALLERY</SectionLabel>
            <h2 className="font-serif font-bold text-[46px] text-navy">
              Real patients. Real <GoldItalic>transformations.</GoldItalic>
            </h2>
          </div>
          <button onClick={onFullGallery} className="btn-outline-dark text-[13px]">
            See full gallery ↗
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {items.map((item, i) => (
             <div key={i} className="reveal bg-white rounded-xl overflow-hidden shadow-sm">
                <div className="h-[220px] relative">
                   <div className="absolute inset-0 bg-[#0d1f3c]">
                      <span className="absolute top-3 left-3 bg-navy text-white rounded-full px-2 py-0.5 font-sans font-semibold text-[10px] uppercase">BEFORE</span>
                   </div>
                   <div className="absolute inset-0 bg-[#1a3a5c] flex justify-end">
                      <div className="w-1/2 h-full bg-[#1a3a5c]"></div>
                      <span className="absolute top-3 right-3 bg-navy text-white rounded-full px-2 py-0.5 font-sans font-semibold text-[10px] uppercase">AFTER</span>
                   </div>
                </div>
                <div className="p-4">
                  <h3 className="font-serif font-bold text-[16px] text-navy mb-0.5">{item.title}</h3>
                  <span className="font-sans font-medium text-[11px] text-gold uppercase tracking-[0.1em]">{item.subtitle}</span>
                </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const GalleryPage = () => {
  const items = [
    { title: "Smile Makeover with Veneers", subtitle: "LAMINATES & VENEERS", beforeBg: "linear-gradient(135deg, #0d1f3c, #0a1830)", afterBg: "linear-gradient(135deg, #1a3a5c, #152e4a)" },
    { title: "Single-Visit Implant Restoration", subtitle: "DENTAL IMPLANTS", beforeBg: "linear-gradient(115deg, #0d1f3c, #0a1830)", afterBg: "linear-gradient(115deg, #152e4a, #1a3a5c)" },
    { title: "Aligner-led Smile Correction", subtitle: "ORTHODONTICS", beforeBg: "linear-gradient(155deg, #0a1830, #0d1f3c)", afterBg: "linear-gradient(155deg, #1a3a5c, #152e4a)" },
    { title: "Whitening Transformation", subtitle: "TEETH WHITENING", beforeBg: "linear-gradient(45deg, #0d1f3c, #0a1830)", afterBg: "linear-gradient(45deg, #3a5c7a, #2a4a6b)" }
  ];

  return (
    <section className="bg-cream pt-[164px] px-[60px] pb-[100px]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-14 reveal">
          <SectionLabel>SMILE GALLERY</SectionLabel>
          <h2 className="font-serif font-bold text-[54px] text-navy leading-[1.2] mb-4">
            Drag to reveal <GoldItalic>real</GoldItalic> transformations.
          </h2>
          <p className="font-serif italic text-[16px] text-navy opacity-70">
            A small, hand-picked selection — shared with patient consent.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, i) => (
             <DragRevealItem 
               key={i} 
               title={item.title} 
               subtitle={item.subtitle} 
               beforeBg={item.beforeBg} 
               afterBg={item.afterBg} 
             />
          ))}
        </div>
      </div>
    </section>
  );
};
