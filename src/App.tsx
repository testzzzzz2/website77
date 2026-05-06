/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero, TickerBar } from './components/Hero';
import { WhyDentaland } from './components/WhyDentaland';
import { Treatments } from './components/Treatments';
import { DrSushilSection, DoctorsGrid } from './components/Doctors';
import { PatientStoriesHome, ReviewsPage } from './components/Reviews';
import { GalleryTeaserHome, GalleryPage } from './components/Gallery';
import { Footer } from './components/Footer';
import { NavyCTA, SectionLabel, GoldItalic } from './components/Common';
import { AboutPage } from './components/About';
import { JournalPage } from './components/Journal';
import { ContactPage } from './components/Contact';
import { MessageCircle } from 'lucide-react';

const DOCTORS_DATA = [
  { name: "Dr. Pankaj Shelke", photoColor: "linear-gradient(135deg, #3a5f7a, #2a4a60)", role: "CROWNS, RCT & TOOTH SENSITIVITY SPECIALIST", credentialsShort: "BDS", meta: "8+ Years · IDA", bio: "Known for an exceptionally gentle hand and meticulous crown work.", pills: ["Crowns & Bridges", "Endodontics", "Tooth Sensitivity"] },
  { name: "Dr. Gaurang Patil", photoColor: "linear-gradient(135deg, #5a7a4a, #4a6a3a)", role: "GENERAL DENTISTRY", credentialsShort: "BDS", meta: "6+ Years · IDA", bio: "Loved by anxious patients for a calm, explanatory style.", pills: ["Preventive Dentistry", "Restorative", "Family Care"] },
  { name: "Dr. Ghevaram Prajapati", photoColor: "linear-gradient(135deg, #2a6a7a, #1a5a6a)", role: "IMPLANTOLOGIST & AESTHETIC DENTIST", credentialsShort: "MDS, Dental Implantology", meta: "10+ Years · IDA · ICOI", bio: "Specialised in full-mouth aesthetic rehabilitation with a focus on natural-looking results.", pills: ["Dental Implants", "Aesthetic Dentistry", "Smile Design"] },
  { name: "Dr. Roma Menghani", photoColor: "linear-gradient(135deg, #2a7a6a, #1a6a5a)", role: "GENERAL DENTISTRY", credentialsShort: "BDS", meta: "5+ Years · IDA", bio: "Brings warmth and patience — a favourite among children and seniors.", pills: ["General Dentistry", "Preventive Care"] },
  { name: "Dr. Amit Jaisinghani", photoColor: "linear-gradient(135deg, #7a2a5a, #6a1a4a)", role: "PERIODONTIST & ORTHODONTIST", credentialsShort: "BDS, Periodontics & Oral Implantology, Orthodontics", meta: "9+ Years · IDA", bio: "Comprehensive gum and braces care with a science-first approach.", pills: ["Periodontics", "Oral Implantology", "Orthodontics"] }
];

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const goToPage = (page: string) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, [activePage]);

  return (
    <div className="min-h-screen">
      <Navbar 
        activePage={activePage} 
        onPageChange={goToPage} 
        onBookClick={() => goToPage('contact')} 
      />

      <main className="animate-fadeIn">
        {activePage === 'home' && (
          <div className="page-home">
            <Hero onBook={() => goToPage('contact')} onExplore={() => goToPage('services')} />
            <TickerBar />
            <WhyDentaland onExplore={() => goToPage('services')} />
            <Treatments onLearnMore={() => goToPage('services')} onViewAll={() => goToPage('services')} />
            <DrSushilSection onMeetTeam={() => goToPage('doctors')} />
            <PatientStoriesHome />
            <GalleryTeaserHome onFullGallery={() => goToPage('gallery')} />
            <NavyCTA onAction={() => goToPage('contact')} onSecondaryAction={() => goToPage('services')} />
          </div>
        )}

        {activePage === 'about' && (
          <div className="page-about">
            <AboutPage />
            <NavyCTA onAction={() => goToPage('contact')} onSecondaryAction={() => goToPage('services')} />
          </div>
        )}

        {activePage === 'services' && (
          <div className="page-services">
            <section className="bg-cream pt-[164px] px-[60px] pb-[60px]">
              <div className="max-w-7xl mx-auto">
                <SectionLabel>OUR TREATMENTS</SectionLabel>
                <h2 className="font-serif font-bold text-[56px] text-navy leading-[1.15] max-w-[700px] mb-5">
                  A full spectrum of <GoldItalic>specialist</GoldItalic> dental care — under one roof.
                </h2>
                <p className="font-serif italic text-[17px] text-navy opacity-72 max-w-[600px]">
                  Each treatment is led by an MDS specialist, supported by laser technology and an obsessive commitment to your comfort.
                </p>
              </div>
            </section>
            {/* Reusing Treatments component logic or styling */}
            <div className="bg-cream px-[60px] pb-[100px]">
               <div className="max-w-7xl mx-auto">
                 <TreatmentsGrid />
               </div>
            </div>
            <NavyCTA onAction={() => goToPage('contact')} onSecondaryAction={() => goToPage('services')} />
          </div>
        )}

        {activePage === 'doctors' && (
          <div className="page-doctors">
            <section className="bg-cream pt-[164px] px-[60px] pb-[60px]">
              <div className="max-w-7xl mx-auto">
                <SectionLabel>OUR TEAM</SectionLabel>
                <h2 className="font-serif font-bold text-[54px] text-navy leading-[1.15] mb-5">
                  The hands and hearts behind your <GoldItalic>smile.</GoldItalic>
                </h2>
                <p className="font-serif italic text-[17px] text-gold opacity-85 max-w-[580px]">
                  Six specialists. Every speciality. One philosophy: gentle, honest, excellent care.
                </p>
              </div>
            </section>
            
            <DrSushilSection />
            <div className="bg-cream px-[60px] pb-[100px]">
              <div className="max-w-7xl mx-auto">
                <DoctorsGrid doctors={DOCTORS_DATA} />
              </div>
            </div>
            <NavyCTA onAction={() => goToPage('contact')} onSecondaryAction={() => goToPage('services')} />
          </div>
        )}

        {activePage === 'reviews' && (
          <div className="page-reviews">
            <ReviewsPage />
            <NavyCTA onAction={() => goToPage('contact')} onSecondaryAction={() => goToPage('services')} />
          </div>
        )}

        {activePage === 'gallery' && (
          <div className="page-gallery">
            <GalleryPage />
            <NavyCTA onAction={() => goToPage('contact')} onSecondaryAction={() => goToPage('services')} />
          </div>
        )}

        {activePage === 'journal' && (
          <div className="page-journal">
            <JournalPage />
          </div>
        )}

        {activePage === 'contact' && (
          <div className="page-contact">
            <ContactPage />
          </div>
        )}
      </main>

      <Footer onPageChange={goToPage} />

      {/* WhatsApp Static/Floating Button */}
      <a 
        href="https://wa.me/919822012345" 
        target="_blank" 
        rel="noreferrer" 
        className="fixed bottom-7 right-7 w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg z-[999] hover:scale-110 transition-transform"
      >
        <MessageCircle className="text-white w-6 h-6" />
      </a>
    </div>
  );
}

const TreatmentsGrid = () => {
  const items = [
    { id: '01', title: 'Dental Implants', desc: 'World-class titanium implants placed by MDS-qualified specialists, with laser-assisted precision and lifetime support.' },
    { id: '02', title: 'Root Canal Treatment', desc: 'Modern endodontics with rotary instruments, magnification and laser disinfection — for fast, predictable, virtually painless results.' },
    { id: '03', title: 'Laser Dentistry', desc: 'From gum reshaping to frenectomies and decay removal — soft and hard tissue lasers deliver precise, comfortable treatment with minimal downtime.' },
    { id: '04', title: 'Orthodontics & Aligners', desc: 'From traditional braces to clear aligners — a personalised plan crafted by our orthodontist for a confident, balanced smile.' },
    { id: '05', title: 'Laminates & Veneers', desc: 'Hand-crafted porcelain veneers and laminates that mask discolouration, gaps and chips — designed to look impossibly natural.' },
    { id: '06', title: 'Crowns & Bridges', desc: 'Premium zirconia, all-ceramic and metal-ceramic crowns and bridges — crafted to match your natural teeth perfectly.' },
    { id: '07', title: 'Wisdom Tooth Removal', desc: 'Surgical and impacted wisdom tooth removal performed by experienced oral surgeons with laser-assisted recovery.' },
    { id: '08', title: 'Teeth Whitening', desc: 'Professional in-office whitening and at-home kits using clinically proven systems — multiple shades brighter, no sensitivity.' }
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {items.map((t, i) => (
        <div key={i} className="reveal white-card flex flex-col group">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gold text-2xl">✨</span>
            <span className="font-sans text-[13px] text-text-muted">{t.id}</span>
          </div>
          <h3 className="font-serif font-bold text-[21px] text-navy mb-2.5">{t.title}</h3>
          <p className="font-sans text-[14px] text-text-muted leading-[1.7] mb-5">{t.desc}</p>
          <button className="mt-auto font-sans font-medium text-[11px] uppercase tracking-[0.1em] text-gold w-fit hover:opacity-70 transition-opacity">
            LEARN MORE →
          </button>
        </div>
      ))}
    </div>
  );
};

