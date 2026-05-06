import React from 'react';
import { SectionLabel } from './Common';

interface TreatmentsProps {
  onLearnMore: (treatment: string) => void;
  onViewAll: () => void;
}

export const Treatments = ({ onLearnMore, onViewAll }: TreatmentsProps) => {
  const treatments = [
    { id: '01', title: 'Dental Implants', desc: 'World-class titanium implants placed by MDS-qualified specialists, with laser-assisted precision and lifetime support.' },
    { id: '02', title: 'Root Canal Treatment', desc: 'Modern endodontics with rotary instruments, magnification and laser disinfection — for fast, predictable, virtually painless results.' },
    { id: '03', title: 'Laser Dentistry', desc: 'From gum reshaping to frenectomies and decay removal — soft and hard tissue lasers deliver precise, comfortable treatment.' },
    { id: '04', title: 'Orthodontics & Aligners', desc: 'From traditional braces to clear aligners — a personalised plan crafted by our orthodontist for a confident, balanced smile.' },
    { id: '05', title: 'Laminates & Veneers', desc: 'Hand-crafted porcelain veneers and laminates that mask discolouration, gaps and chips — designed to look impossibly natural.' },
    { id: '06', title: 'Crowns & Bridges', desc: 'Premium zirconia, all-ceramic and metal-ceramic crowns and bridges — crafted to match your natural teeth perfectly.' },
    { id: '07', title: 'Wisdom Tooth Removal', desc: 'Surgical and impacted wisdom tooth removal performed by experienced oral surgeons with laser-assisted recovery.' },
    { id: '08', title: 'Teeth Whitening', desc: 'Professional in-office whitening and at-home kits using clinically proven systems — multiple shades brighter, no sensitivity.' }
  ];

  return (
    <section className="bg-navy relative py-[100px] px-[60px] overflow-hidden">
      {/* Background with Diagonal Lines */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="treatmentsDiagonalLines" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="60" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#treatmentsDiagonalLines)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 reveal">
          <div>
            <span className="block font-sans font-medium text-[11px] uppercase tracking-[0.15em] text-gold mb-3.5">
              OUR TREATMENTS
            </span>
            <h2 className="font-serif font-bold text-[46px] text-white leading-tight">
              Comprehensive care for every smile.
            </h2>
          </div>
          <button 
            onClick={onViewAll} 
            className="bg-transparent border-2 border-gold text-gold py-[10px] px-[22px] rounded-md font-sans font-semibold text-[13px] transition-all hover:bg-gold hover:text-navy"
          >
            View all services ↗
          </button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {treatments.map((t, i) => (
            <div key={i} className="reveal bg-white/5 border border-white/10 rounded-md p-7 flex flex-col group hover:bg-white/10 transition-all">
              <div className="flex justify-between items-center mb-5">
                <span className="text-gold text-2xl">✨</span>
                <span className="font-sans text-[13px] text-white/40">{t.id}</span>
              </div>
              <h3 className="font-serif font-bold text-[18px] text-white mb-2">{t.title}</h3>
              <p className="font-sans text-[13px] text-white/65 leading-[1.6] mb-4 line-clamp-2">
                {t.desc}
              </p>
              <button onClick={() => onLearnMore(t.title)} className="mt-auto font-sans font-medium text-[11px] uppercase tracking-[0.1em] text-gold w-fit hover:opacity-70 transition-opacity">
                LEARN MORE ↗
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
