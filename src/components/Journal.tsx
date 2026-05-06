import React from 'react';
import { SectionLabel, GoldItalic } from './Common';

export const JournalPage = () => {
  const articles = [
    { category: "ENDODONTICS", title: "Root Canal Treatment: 7 Myths Busted by a Pune Dentist", excerpt: "From 'RCTs are painful' to 'just extract it' — we tackle the seven myths that keep people from saving their...", date: "Jan 03, 2025", readTime: "6 min read", photoBg: "linear-gradient(135deg,#2a3a5a,#1a2a4a)" },
    { category: "LASER", title: "Laser Dentistry vs Traditional Dentistry — What's the Difference?", excerpt: "Why we built Dentaland as a laser-equipped centre, and what that actually means for your comfort and...", date: "Dec 21, 2024", readTime: "5 min read", photoBg: "linear-gradient(135deg,#1a3a4a,#0a2a3a)" },
    { category: "ORTHODONTICS", title: "Braces vs Invisible Aligners: Which Is Right for You in Pune?", excerpt: "A practical, no-nonsense comparison to help you choose between traditional braces and clear aligners.", date: "Dec 14, 2024", readTime: "8 min read", photoBg: "linear-gradient(135deg,#1a2a4a,#2a3a6a)" },
    { category: "PATIENT CARE", title: "Why Painless Dentistry Is Now Possible (And Where to Find It in Pune)", excerpt: "Modern anaesthesia, lasers, and a calmer chairside manner have transformed dentistry. Here's what to...", date: "Dec 02, 2024", readTime: "5 min read", photoBg: "linear-gradient(135deg,#3a2a4a,#2a1a3a)" },
    { category: "PATIENT CARE", title: "Signs You Need a Root Canal — Don't Ignore These", excerpt: "Six warning signs that mean it's time to see a dentist before the problem becomes an emergency.", date: "Nov 24, 2024", readTime: "4 min read", photoBg: "linear-gradient(135deg,#2a3a2a,#1a2a1a)" }
  ];

  return (
    <section className="bg-cream pt-[164px] px-[60px] pb-[100px]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-14 reveal">
          <SectionLabel>JOURNAL</SectionLabel>
          <h2 className="font-serif font-bold text-[54px] text-navy leading-[1.2] mb-4">
            Stories, tips and <GoldItalic>honest</GoldItalic> guides from our dentists.
          </h2>
        </header>

        {/* Featured Article */}
        <article className="reveal bg-white rounded-xl overflow-hidden shadow-md flex flex-col lg:flex-row mb-12">
          <div className="lg:w-[55%] min-h-[280px]" style={{ background: 'linear-gradient(135deg, #1a3a2a, #2a5a3a)' }}>
            {/* Featured Image Placeholder */}
            <div className="w-full h-full flex items-center justify-center text-white/20 text-4xl">🦷</div>
          </div>
          <div className="lg:w-[45%] p-10 flex flex-col justify-center">
            <span className="font-sans font-medium text-[11px] text-gold uppercase tracking-[0.15em] mb-3">IMPLANTS</span>
            <h3 className="font-serif font-bold text-[30px] text-navy leading-[1.3] mb-3 hover:text-gold transition-colors cursor-pointer">
              How Much Do Dental Implants Cost in Pune? (2025 Honest Guide)
            </h3>
            <p className="font-sans text-[14px] text-text-muted leading-[1.7] mb-4">
              An honest, up-to-date breakdown of implant pricing in Pune — what you actually pay for, and how to avoid hidden costs.
            </p>
            <div className="font-sans text-[13px] text-text-muted mb-5">
              Dr. Sushil Phansopkar · Jan 12, 2025 · ⏱ 7 min read
            </div>
            <button className="font-sans font-semibold text-[12px] text-gold uppercase tracking-[0.1em] hover:opacity-70 transition-opacity w-fit">
              READ ARTICLE ↗
            </button>
          </div>
        </article>

        {/* Secondary Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {articles.map((article, i) => (
            <article key={i} className="reveal bg-white rounded-xl overflow-hidden shadow-sm flex flex-col group">
              <div className="h-[180px] w-full" style={{ background: article.photoBg }}>
                {/* Placeholder */}
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <span className="font-sans font-medium text-[11px] text-gold uppercase tracking-[0.15em] mb-3">{article.category}</span>
                <h4 className="font-serif font-bold text-[19px] text-navy leading-[1.35] mb-2 hover:text-gold transition-colors cursor-pointer line-clamp-3">
                  {article.title}
                </h4>
                <p className="font-sans text-[13px] text-text-muted leading-relaxed mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="mt-auto font-sans text-[12px] text-text-muted">
                  {article.date} · {article.readTime}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
