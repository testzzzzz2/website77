import React from 'react';
import { SectionLabel, GoldItalic } from './Common';

interface HeroProps {
  onBook: () => void;
  onExplore: () => void;
}

export const Hero = ({ onBook, onExplore }: HeroProps) => {
  return (
    <section id="home-hero" className="relative h-screen min-h-[700px] bg-[#0a1b3d] overflow-hidden flex flex-col justify-center pt-16">
      {/* Background with Diagonal Lines */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(135deg,#0a1b3d_0%,#0d2347_50%,#112952_100%)]">
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
          <svg width="100%" height="100%">
            <pattern id="heroDiagonalLines" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="80" stroke="white" strokeWidth="0.8" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#heroDiagonalLines)" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-navy/60"></div>
      </div>

      <div className="relative z-10 px-[60px] w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="max-w-[720px]">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-7">
            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse-dot"></span>
            <span className="font-sans font-medium text-[10px] uppercase tracking-[0.12em] text-white">
              NOW ACCEPTING NEW PATIENTS · PIMPRI-CHINCHWAD
            </span>
          </div>

          <h1 className="font-serif font-bold text-[72px] text-white leading-[1.12] mb-6">
            Pune's Most Trusted <br />
            <span className="font-normal italic text-gold">Smile Studio —</span> <br />
            Where Expertise Meets Comfort.
          </h1>

          <p className="font-sans font-normal text-[17px] text-white/82 max-w-[520px] leading-[1.7] mb-9">
            Painless. Precise. Personalised. Experience dental care the way it was always meant to feel — at Dentaland, Pune.
          </p>

          <div className="flex gap-4 mb-12">
            <button 
              onClick={onBook} 
              className="bg-transparent border-2 border-gold text-gold px-7 py-3.5 rounded-md font-sans font-semibold text-[14px] transition-all hover:bg-gold hover:text-navy flex items-center gap-2"
            >
              Book Free Consultation <span className="text-gold">›</span>
            </button>
            <button 
              onClick={onExplore} 
              className="bg-transparent border-2 border-gold text-gold px-7 py-3 rounded-md font-sans font-semibold text-[14px] transition-all hover:bg-gold hover:text-navy"
            >
              Explore Treatments
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-x-8 gap-y-6">
            <TrustBadge icon="⭐" value="4.5+" label1="Justdial" label2="64+ Reviews" />
            <TrustBadge icon="👍" value="54+" label1="Practo" label2="Recommendations" />
            <TrustBadge icon="✓" value="IDA" label1="Certified" label2="Member Clinic" />
            <TrustBadge icon="✓" value="ISO" label1="9001:2008" label2="Quality Audited" />
            <TrustBadge icon="⚡" value="Laser-" label1="Equipped" label2="Painless Care" />
            <TrustBadge icon="+" value="14+" label1="Years" label2="Trusted Care" />
          </div>
        </div>

        {/* Floating Card */}
        <div className="hidden lg:block w-[290px] bg-white rounded-[14px] p-7 shadow-lg">
          <span className="block font-sans font-medium text-[10px] text-gold uppercase tracking-[0.15em] mb-2.5">
            TODAY AT THE CLINIC
          </span>
          <h3 className="font-serif font-bold text-[18px] text-navy leading-[1.4] mb-3.5">
            3 free consultation slots remaining today.
          </h3>
          <p className="font-serif italic text-[13px] text-text-muted mb-2.5">
            "The doctor explained everything thoroughly — best clinic in the locality."
          </p>
          <div className="flex gap-0.5 mb-2.5 text-gold text-sm">
            <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
          </div>
          <div className="font-sans text-[12px] text-text-muted mb-4.5">
            4.5 · 64+ reviews · Justdial
          </div>
          <button onClick={onBook} className="w-full bg-gold text-navy py-3 px-4 rounded-md font-sans font-semibold text-[14px] hover:bg-[#b8963e] transition-colors">
            Reserve a slot
          </button>
        </div>
      </div>
    </section>
  );
};

const TrustBadge = ({ icon, value, label1, label2 }: { icon: string, value: string, label1: string, label2: string }) => (
  <div className="flex flex-col items-center gap-1">
    <span className="text-gold text-[18px]">{icon}</span>
    <span className="font-sans font-semibold text-[15px] text-white">{value}</span>
    <div className="flex flex-col items-center">
      <span className="font-sans font-normal text-[11px] text-gold uppercase tracking-wider">{label1}</span>
      <span className="font-sans font-normal text-[10px] text-white/60">{label2}</span>
    </div>
  </div>
);

export const TickerBar = () => (
  <div className="h-12 bg-navy overflow-hidden relative flex items-center border-y border-white/5">
    <div className="marquee-content flex items-center whitespace-nowrap">
      {[...Array(4)].map((_, i) => (
        <span key={i} className="flex items-center gap-4 px-2">
          <span className="text-white font-sans text-[13px]">Pain-free wisdom tooth removal</span>
          <span className="text-gold">◆</span>
          <span className="text-white font-sans text-[13px]">Best dental clinic in the locality</span>
          <span className="text-gold">◆</span>
          <span className="text-white font-sans text-[13px]">Doctor explained everything thoroughly</span>
          <span className="text-gold">◆</span>
          <span className="text-white font-sans text-[13px]">Affordable charges, amazing care</span>
          <span className="text-gold">◆</span>
          <span className="text-white font-sans text-[13px]">Comfortable, calm atmosphere</span>
          <span className="text-gold">◆</span>
          <span className="text-white font-sans text-[13px]">Music played during treatment — loved it</span>
          <span className="text-gold">◆</span>
          <span className="text-white font-sans text-[13px]">ISO-audited quality standards</span>
          <span className="text-gold">◆</span>
          <span className="text-white font-sans text-[13px]">54+ Practo recommendations</span>
          <span className="text-gold px-2">◆</span>
        </span>
      ))}
    </div>
  </div>
);
