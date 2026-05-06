import React from 'react';
import { SectionLabel, GoldItalic } from './Common';

export const AboutPage = () => {
  return (
    <section className="bg-cream pt-[164px] pb-[100px] px-[60px]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 mb-24">
        <div className="lg:w-[55%] reveal">
          <SectionLabel>ABOUT DENTALAND</SectionLabel>
          <h2 className="font-serif font-bold text-[52px] text-navy leading-[1.2] mb-6">
            More than a clinic — a <GoldItalic>promise</GoldItalic> of painless, honest dental care.
          </h2>
          <p className="font-serif italic text-[17px] text-navy opacity-70 max-w-[520px] mb-9">
            Dentaland was founded with one belief: that visiting the dentist should never feel scary.
          </p>
          
          <div className="space-y-6 max-w-[520px] font-sans text-text-dark text-[15px] leading-[1.8]">
            <p>
              From the moment you walk in — greeted by a calm atmosphere, soothing music, and a team that takes time to listen — every detail is designed around your comfort.
            </p>
            <p>
              Led by Dr. Sushil Phansopkar (BDS, MDS), Dentaland has served thousands of patients across Pune and Pimpri-Chinchwad with the highest standards of care, backed by ISO-audited quality systems, IDA membership, and laser-equipped treatment rooms.
            </p>
            <p>
              We're not the biggest clinic in Pune. We're the one your neighbour quietly recommends — the one your aunt drives across town for. That's the standard we hold ourselves to, every single day.
            </p>
          </div>
        </div>

        <div className="lg:w-[42%] reveal">
           <div className="w-full aspect-[3/4] border-radius-[12px] bg-gradient-to-br from-[#c8f0f0] to-[#e0f0f0] rounded-xl overflow-hidden shadow-lg relative">
              {/* Image Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-teal opacity-20">
                 <span className="text-6xl">🏥</span>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto reveal">
        <SectionLabel>OUR CORE PHILOSOPHY</SectionLabel>
        <h2 className="font-serif font-bold text-[44px] text-navy mb-12">Four promises we make to every patient.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
           <PromiseCard 
             icon="👁" 
             title="We explain every procedure before we begin." 
             desc="Informed consent isn't a form — it's a conversation we never skip." 
           />
           <PromiseCard 
             icon="🤍" 
             title="We treat your family like our own." 
             desc="From your first phone call to your last follow-up, you're family at Dentaland." 
           />
           <PromiseCard 
             icon="✏️" 
             title="We never rush a treatment or cut corners." 
             desc="Every implant, every crown, every filling — done with the time it deserves." 
           />
           <PromiseCard 
             icon="📋" 
             title="We believe quality dentistry shouldn't cost a fortune." 
             desc="Transparent pricing and EMI options, because care shouldn't be a luxury." 
           />
        </div>
      </div>
    </section>
  );
};

const PromiseCard = ({ icon, title, desc }: { icon: string, title: string, desc: string }) => (
  <div className="white-card flex flex-col gap-4">
    <div className="w-8 h-8 rounded-full bg-teal/10 flex items-center justify-center text-teal">
       {icon}
    </div>
    <div>
      <h4 className="font-serif font-bold text-[18px] text-navy mb-2">{title}</h4>
      <p className="font-sans text-[14px] text-text-muted leading-[1.7]">{desc}</p>
    </div>
  </div>
);
