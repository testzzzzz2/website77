import React from 'react';
import { SectionLabel, GoldItalic } from './Common';
import { Bolt, GraduationCap, MessageCircle, CheckCircle, Clipboard, Music } from 'lucide-react';

interface WhyDentalandProps {
  onExplore: () => void;
}

export const WhyDentaland = ({ onExplore }: WhyDentalandProps) => {
  const reasons = [
    { title: "Laser-Equipped for Painless Precision", desc: "Soft and hard tissue lasers reduce bleeding, sutures and recovery time.", icon: <Bolt className="w-full h-full" /> },
    { title: "MDS-Qualified Specialists", desc: "Implantology, endodontics, periodontics — every speciality, in-house.", icon: <GraduationCap className="w-full h-full" /> },
    { title: "Every Procedure Explained", desc: "Clear, jargon-free conversations before, during and after your visit.", icon: <MessageCircle className="w-full h-full" /> },
    { title: "ISO-Audited Quality Standards", desc: "Sterilisation and clinical protocols audited to ISO 9001:2008 standards.", icon: <CheckCircle className="w-full h-full" /> },
    { title: "Transparent, Affordable Pricing", desc: "Written estimates up front. EMI options. No hidden costs.", icon: <Clipboard className="w-full h-full" /> },
    { title: "Relaxing Atmosphere", desc: "From soothing piano to your favourite playlist — your comfort, your soundtrack.", icon: <Music className="w-full h-full" /> }
  ];

  return (
    <section className="bg-cream py-[100px] px-[60px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[40%_58%] gap-[60px] items-start">
        <div className="reveal">
          <SectionLabel>WHY DENTALAND</SectionLabel>
          <h2 className="font-serif font-bold text-[52px] text-navy leading-[1.2] mb-5">
            Six reasons families <br />
            across Pune call us <br />
            their <GoldItalic>forever</GoldItalic> dentists.
          </h2>
          <p className="font-serif italic text-[16px] text-gold opacity-85">
            Modern equipment is just the beginning. The real difference is the people, the calm, and how genuinely we care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {reasons.map((reason, i) => (
            <div key={i} className="white-card reveal flex flex-col gap-5">
              <div className="w-6 h-6 text-teal">
                {reason.icon}
              </div>
              <div>
                <h3 className="font-serif font-bold text-[17px] text-navy mb-2">{reason.title}</h3>
                <p className="font-sans text-[13px] text-text-muted leading-relaxed">{reason.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 py-12 px-8 bg-navy rounded-[3rem] text-center relative overflow-hidden reveal">
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-gold opacity-10 blur-[80px]" />
        <p className="font-serif text-[24px] md:text-[30px] text-white italic max-w-3xl mx-auto relative z-10 leading-relaxed">
          "We believe high-end dental care shouldn't cost a fortune or cause fear. Every treatment is a promise of quality and kindness."
        </p>
      </div>
    </section>
  );
};
