import React, { useState, useEffect } from 'react';
import { SectionLabel, GoldItalic } from './Common';

const ALL_REVIEWS = [
  { text: "The doctor understands your concerns and explains everything in a way you actually understand. Best dental clinic in the entire locality.", name: "Verified Patient", source: "General Consultation · Practo", stars: 5, category: "general-consultation" },
  { text: "Painless treatment, done smoothly. My wife also had front tooth surgery here — both experiences were excellent.", name: "Verified Patient", source: "Front Tooth Surgery · Practo", stars: 5, category: "front-tooth-surgery" },
  { text: "Charges are affordable. Staff is polite. I'll definitely recommend Dentaland to everyone I know.", name: "Verified Patient", source: "Cleaning & Filling · Practo", stars: 5, category: "cleaning-filling" },
  { text: "Siddhant had a great tooth removal. He was in pain and we were worried, but the doctor's approach made us comfortable immediately.", name: "Verified Parent", source: "Tooth Removal · Justdial", stars: 5, category: "tooth-removal" },
  { text: "The songs they play during treatment are awesome! Treatment was systematic, well-diagnosed, and thoroughly explained.", name: "Verified Patient", source: "Root Canal · Dentee", stars: 5, category: "root-canal" },
  { text: "Pain-free wisdom tooth removal — I genuinely could not believe it was over. The team is amazing.", name: "Verified Patient", source: "Wisdom Tooth · Justdial", stars: 5, category: "wisdom-tooth" },
  { text: "Doctor explains the whole procedure properly and gives all essential guidance during treatment. Highly recommend.", name: "Verified Patient", source: "Laser Surgery · Justdial", stars: 4.5, category: "laser-surgery" },
  { text: "Two implants done over six months. Comfortable, professional, and the results look completely natural.", name: "Verified Patient", source: "Implants · Practo", stars: 5, category: "implants" }
];

export const PatientStoriesHome = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % ALL_REVIEWS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + ALL_REVIEWS.length) % ALL_REVIEWS.length);

  return (
    <section className="bg-white py-[100px] px-[60px] reveal">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-[60px]">
        <div className="lg:w-[38%] reveal">
          <SectionLabel>PATIENT STORIES</SectionLabel>
          <h2 className="font-serif font-bold text-[46px] text-navy leading-[1.2] mb-4">
            The kind of reviews that <br />
            <GoldItalic>make us blush.</GoldItalic>
          </h2>
          <p className="font-sans text-[14px] text-text-muted max-w-[320px] leading-[1.8] mb-7">
            Real reviews from verified patients on Practo, Justdial and Dentee. No edits, no filters — just honest words.
          </p>
          
          <div className="flex flex-col gap-3">
             <div className="flex gap-2.5">
                <button onClick={prev} className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center text-navy transition-all hover:bg-navy hover:text-white">‹</button>
                <button onClick={next} className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center text-navy transition-all hover:bg-navy hover:text-white">›</button>
             </div>
             <span className="font-sans text-[13px] text-text-muted">0{current + 1} / 0{ALL_REVIEWS.length}</span>
          </div>
        </div>

        <div className="lg:w-[58%] w-full relative h-[380px] md:h-[300px]">
          <div className="absolute inset-0 bg-beige rounded-2xl p-11 shadow-sm overflow-hidden flex flex-col items-center justify-center">
            <span className="font-serif text-[56px] text-gold/90 leading-none mb-2 select-none">“</span>
            
            <div className="flex-grow flex flex-col items-center justify-center text-center">
               <p className="font-serif italic text-xl md:text-[22px] text-navy leading-[1.7] mb-8 animate-fadeIn">
                 "{ALL_REVIEWS[current].text}"
               </p>
            </div>

            <div className="w-full flex justify-between items-end mt-auto">
              <div className="text-left">
                <span className="block font-sans font-semibold text-[13px] text-navy">{ALL_REVIEWS[current].name}</span>
                <span className="font-sans text-[12px] text-text-muted">{ALL_REVIEWS[current].source}</span>
              </div>
              <div className="flex gap-0.5 text-gold text-lg">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i + 1 <= ALL_REVIEWS[current].stars ? '★' : '½'}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ReviewsPage = () => {
  const [filter, setFilter] = useState('ALL');
  const filters = ['ALL', 'GENERAL CONSULTATION', 'TOOTH REMOVAL', 'FRONT TOOTH SURGERY', 'ROOT CANAL', 'LASER SURGERY', 'CLEANING & FILLING', 'WISDOM TOOTH', 'IMPLANTS'];

  const filtered = ALL_REVIEWS.filter(r => filter === 'ALL' || r.category === filter.toLowerCase().replace(/ /g, '-').replace(/&/g, ''));

  return (
    <section className="bg-cream pt-[164px] px-[60px] pb-[100px]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 reveal">
          <SectionLabel>PATIENT STORIES</SectionLabel>
          <h2 className="font-serif font-bold text-[54px] text-navy leading-[1.15] mb-4">
            Honest words from <GoldItalic>real patients.</GoldItalic>
          </h2>
          <p className="font-serif italic text-[17px] text-navy opacity-70 max-w-[560px]">
            Verified reviews from Practo, Justdial and Dentee — paraphrased only for brevity.
          </p>
        </header>

        <div className="flex flex-wrap gap-2 mb-10 reveal">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-[18px] py-2 font-sans font-medium text-[12px] uppercase tracking-[0.06em] transition-all ${filter === f ? 'bg-navy text-white' : 'bg-white border border-black/15 text-navy hover:border-navy'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((r, i) => (
             <div 
               key={i} 
               className={`reveal bg-white rounded-xl p-7 shadow-sm flex flex-col ${i === 6 ? 'lg:col-start-2' : ''} ${i === 7 ? 'lg:col-start-3' : ''}`}
             >
                <span className="font-serif text-[44px] text-gold/85 leading-none mb-2">“</span>
                <p className="font-serif italic text-[16px] text-navy leading-[1.7] mb-5 flex-grow">"{r.text}"</p>
                <div className="mt-auto flex justify-between items-end">
                  <div className="text-left">
                    <span className="block font-sans font-semibold text-[13px] text-navy">{r.name}</span>
                    <span className="font-sans text-[12px] text-text-muted">{r.source}</span>
                  </div>
                  <div className="flex gap-0.5 text-gold text-sm underline-offset-1">
                    {[...Array(5)].map((_, j) => (
                      <span key={j}>{j + 1 <= r.stars ? '★' : '½'}</span>
                    ))}
                  </div>
                </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};
