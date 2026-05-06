import React from 'react';
import { SectionLabel, GoldItalic } from './Common';
import { Phone, MapPin, Clock } from 'lucide-react';

export const Footer = ({ onPageChange }: { onPageChange: (page: string) => void }) => {
  return (
    <footer className="bg-navy pt-[70px] px-[60px] pb-10 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-[38px] h-[38px] bg-navy border border-gold/30 rounded-md flex items-center justify-center">
                <span className="font-serif font-bold text-xl text-gold">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-semibold text-[15px] text-white tracking-[0.02em] leading-tight">Dentaland</span>
                <span className="font-sans font-medium text-[8px] text-white tracking-[0.12em] opacity-65">IMPLANT & LASER CENTRE</span>
              </div>
            </div>
            
            <p className="font-serif italic text-[15px] text-gold opacity-85 leading-relaxed">
              "Painless. Precise. Personalised. Dental care the way it was always meant to feel."
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 text-[13px] opacity-80 leading-relaxed">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-1" />
                <span>Rajchhaya Apartments, Shop No. 01-02, Ground Floor, Plot No. 2, Sector 20, Sanechowk, Near Sai Hospital, Chikhali Road, Pimpri-Chinchwad, Pune — 411062</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] opacity-80">
                <Phone className="w-4 h-4 text-gold" />
                <span>+91 98220 12345</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] opacity-80">
                <span className="w-4 h-4 text-gold flex items-center justify-center text-lg">✉</span>
                <span>care@dentaland.in</span>
              </div>
              <div className="flex flex-col gap-1 text-[13px] opacity-80">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-gold" />
                  <span>Mon – Sat : 10:00 AM – 9:00 PM</span>
                </div>
                <span className="pl-6.5 text-[11px] opacity-60">Sunday by appointment only</span>
              </div>
            </div>
          </div>

          {/* Column 2 - Treatments */}
          <div>
            <h4 className="font-sans font-medium text-[11px] uppercase tracking-[0.15em] text-gold mb-5">TREATMENTS</h4>
            <div className="flex flex-col gap-2.5">
              {['Dental Implants', 'Root Canal Treatment', 'Laser Dentistry', 'Orthodontics & Aligners', 'Laminates & Veneers', 'Crowns & Bridges'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => onPageChange('services')}
                  className="w-fit font-sans text-[14px] text-white opacity-75 transition-all hover:text-gold hover:opacity-100 text-left"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3 - Clinic */}
          <div>
            <h4 className="font-sans font-medium text-[11px] uppercase tracking-[0.15em] text-gold mb-5">CLINIC</h4>
            <div className="flex flex-col gap-2.5">
              {['About', 'Doctors', 'Reviews', 'Smile Gallery', 'Journal', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => onPageChange(item.toLowerCase().replace(' ', '-'))}
                  className="w-fit font-sans text-[14px] text-white opacity-75 transition-all hover:text-gold hover:opacity-100 text-left"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Column 4 - Follow */}
          <div>
            <h4 className="font-sans font-medium text-[11px] uppercase tracking-[0.15em] text-gold mb-5">FOLLOW</h4>
            <div className="flex items-center gap-4">
              <a href="#" className="flex items-center gap-2.5 font-sans text-[14px] text-white opacity-75 hover:opacity-100">
                <span className="w-[18px] h-[18px]">📸</span>
                <span>@dentaland_official</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] opacity-50">
          <p>© 2026 Dentaland Dental Clinic Implant & Laser Centre. All rights reserved.</p>
          <p>Privacy · Terms · NABH-grade hygiene · ISO 9001:2008 audited</p>
        </div>
      </div>
    </footer>
  );
};
