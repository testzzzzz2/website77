import React from 'react';

export const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="block font-sans font-medium text-[11px] uppercase tracking-[0.15em] text-gold mb-3.5">
    {children}
  </span>
);

export const GoldItalic = ({ children }: { children: React.ReactNode }) => (
  <span className="font-serif italic font-normal text-gold inline">{children}</span>
);

export const NavyCTA = ({ onAction, onSecondaryAction }: { onAction: () => void, onSecondaryAction?: () => void }) => (
  <section className="bg-navy relative overflow-hidden py-[120px] px-10 text-center">
    {/* Diagonal Line Pattern Overlay */}
    <div className="absolute inset-0 pointer-events-none opacity-5">
      <svg width="100%" height="100%" className="w-full h-full">
        <pattern id="diagonalLines" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="60" stroke="white" strokeWidth="0.5" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#diagonalLines)" />
      </svg>
    </div>

    <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
      <svg className="w-6 h-6 text-gold mb-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </svg>
      
      <h2 className="font-serif font-bold text-[58px] text-white leading-[1.1] mb-3">
        Your smile <br />
        deserves the best.
      </h2>
      
      <p className="font-serif italic text-xl text-gold mb-3">
        Book your appointment today — it's free.
      </p>
      
      <p className="font-sans font-normal text-[14px] text-white/70 max-w-xl mb-8 leading-[1.8]">
        Limited consultation slots available this week. Our team will WhatsApp you within 30 minutes to confirm your visit.
      </p>
      
      <div className="flex flex-wrap justify-center gap-4">
        <button 
          onClick={onAction}
          className="bg-transparent border-2 border-gold text-gold px-7 py-3.5 rounded-md font-sans font-semibold text-[14px] transition-colors hover:bg-gold hover:text-navy"
        >
          Book Free Consultation
        </button>
        {onSecondaryAction && (
          <button 
            onClick={onSecondaryAction}
            className="bg-transparent border-2 border-gold text-gold px-7 py-3 rounded-md font-sans font-semibold text-[14px] transition-all hover:bg-gold hover:text-navy"
          >
            Explore Treatments
          </button>
        )}
      </div>
    </div>
  </section>
);
