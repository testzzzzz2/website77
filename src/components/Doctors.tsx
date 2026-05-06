import React from 'react';
import { SectionLabel, GoldItalic } from './Common';

interface DoctorInfo {
  name: string;
  photoColor: string;
  role: string;
  credentialsShort: string;
  meta: string;
  bio: string;
  pills: string[];
}

export const DoctorsGrid = ({ doctors }: { doctors: DoctorInfo[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
    {doctors.map((doc, i) => (
      <div key={i} className="reveal bg-white rounded-xl overflow-hidden shadow-sm flex flex-col group">
        <div className="h-[220px] w-full" style={{ background: doc.photoColor }}>
          {/* Placeholder for photo */}
          <div className="w-full h-full flex items-center justify-center opacity-20 text-white italic">
            {doc.name}
          </div>
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <span className="font-sans font-medium text-[11px] text-gold uppercase tracking-[0.15em] mb-2">{doc.role}</span>
          <h3 className="font-serif font-bold text-[22px] text-navy mb-1.5">{doc.name}</h3>
          <p className="font-sans text-[13px] text-text-muted mb-1">{doc.credentialsShort}</p>
          <p className="font-sans font-medium text-[13px] text-gold mb-3">{doc.meta}</p>
          <p className="font-sans text-[13px] text-text-muted leading-[1.7] mb-4 flex-grow">
            {doc.bio}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {doc.pills.map((pill, j) => (
              <span key={j} className="pill-tag text-[10px] py-[3px] px-3">{pill}</span>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const DrSushilSection = ({ onMeetTeam }: { onMeetTeam?: () => void }) => (
  <section id="doctor-featured" className="bg-cream py-[100px] px-[60px]">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
      <div className="lg:w-[44%] relative reveal">
        <div className="aspect-[4/5] w-full bg-gradient-to-br from-[#2a4a6b] to-[#1a3050] rounded-xl overflow-hidden relative shadow-lg">
           {/* Placeholder doctor content */}
           <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20 italic">
              <span className="text-4xl mb-4">⚕️</span>
              <span className="text-xl">Dr. Sushil Phansopkar</span>
           </div>
        </div>
        <div className="absolute -bottom-5 -right-5 bg-gold rounded-xl p-5 shadow-lg reveal">
           <span className="block font-serif font-bold text-[36px] text-navy leading-none">14⁺</span>
           <span className="block font-sans font-semibold text-[9px] text-navy uppercase tracking-[0.12em] mt-1">YEARS OF EXPERT CARE</span>
        </div>
      </div>

      <div className="lg:w-[54%] reveal">
        <SectionLabel>MEET YOUR DENTIST</SectionLabel>
        <h2 className="font-serif font-bold text-[44px] text-navy mb-2.5">Dr. Sushil Phansopkar</h2>
        <p className="font-serif italic text-[18px] text-gold mb-5">Lead Dentist & Implantologist</p>
        
        <p className="font-sans text-[15px] text-text-dark leading-[1.8] max-w-[480px] mb-7">
          With over 14 years of clinical practice and a public-health driven philosophy, Dr. Sushil leads Dentaland with a steadfast commitment to honesty, comfort, and accessible excellence.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5 mb-7">
          <CredentialItem label="QUALIFICATIONS" value="BDS, MDS (Public Health Dentistry)" />
          <CredentialItem label="EXPERIENCE" value="14+ Years" />
          <CredentialItem label="EDUCATION" value="KLE Dental College, Belgaum · Dr. D.Y. Patil Dental College, Pune" />
          <CredentialItem label="MEMBERSHIPS" value="IDA · IAPHD · ISO Internal Auditor (9001:2008)" />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-7">
          {['Implants', 'Laminates', 'RCT', 'Laser Surgery', 'FPD'].map(t => (
            <span key={t} className="pill-tag">{t}</span>
          ))}
        </div>

        <div className="bg-beige border-l-4 border-gold rounded-md p-4 mb-7 max-w-lg">
          <SectionLabel>RECOGNISED</SectionLabel>
          <p className="font-sans text-[13px] text-navy">Best Abstract Award — Research on Root Caries & Dental Care Utilisation</p>
        </div>

        {onMeetTeam && (
          <button onClick={onMeetTeam} className="btn-outline-dark">
            Meet the full team ›
          </button>
        )}
      </div>
    </div>
  </section>
);

const CredentialItem = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col gap-1">
    <span className="font-sans font-medium text-[10px] text-gold uppercase tracking-[0.12em]">{label}</span>
    <span className="font-sans text-[14px] text-navy leading-snug">{value}</span>
  </div>
);
