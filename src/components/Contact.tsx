import React, { useState } from 'react';
import { SectionLabel, GoldItalic } from './Common';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';

export const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const treatments = [
    "Dental Implants", "Root Canal Treatment", "Laser Dentistry",
    "Orthodontics & Aligners", "Laminates & Veneers",
    "Crowns & Bridges", "Wisdom Tooth Removal", "Teeth Whitening",
    "General Consultation"
  ];

  return (
    <section className="bg-cream pt-[164px] px-[60px] pb-[100px]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-14 reveal">
          <SectionLabel>BOOK A VISIT</SectionLabel>
          <h2 className="font-serif font-bold text-[54px] text-navy leading-[1.2] mb-5">
            Reserve your <GoldItalic>complimentary</GoldItalic> consultation.
          </h2>
          <p className="font-serif italic text-[17px] text-navy opacity-70 max-w-[540px]">
            A no-pressure chat with our team. Walk away with a clear plan, transparent pricing, and zero obligation.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Form Card */}
          <div className="lg:w-[60%] w-full bg-white rounded-xl p-10 shadow-lg reveal">
            <SectionLabel>BOOK YOUR VISIT</SectionLabel>
            <h3 className="font-serif font-bold text-[26px] text-navy mb-1.5">Reserve a complimentary consultation.</h3>
            <p className="font-sans text-[14px] text-text-muted mb-7">Three details — that's it. We'll reach out to confirm.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput label="Full Name *" placeholder="Your name" required />
                <FormInput label="Phone *" placeholder="+91 9XXXX XXXXX" required />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput label="Email" placeholder="you@email.com" type="email" />
                <div className="flex flex-col gap-1.5">
                   <label className="font-sans font-medium text-[13px] text-navy">Treatment</label>
                   <select 
                     defaultValue=""
                     className="w-full p-3 border border-border rounded-md font-sans text-[14px] outline-none focus:border-gold focus:ring-4 focus:ring-gold/15 transition-all"
                   >
                      <option value="" disabled>Select a treatment</option>
                      {treatments.map(t => <option key={t} value={t}>{t}</option>)}
                   </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput label="Preferred date" type="date" required />
                <FormInput label="Anything we should know?" placeholder="Optional" />
              </div>
              
              <div className="pt-6">
                <button 
                  type="submit" 
                  className="w-full bg-gold text-navy py-4 rounded-md font-sans font-semibold text-[15px] hover:bg-[#b8963e] transition-all active:scale-[0.98]"
                >
                  Book Free Consultation
                </button>
                {submitted && (
                  <p className="mt-4 text-center font-sans text-[14px] text-green-700 animate-fadeIn">
                    ✓ Thank you! We'll WhatsApp you within 30 minutes to confirm your appointment.
                  </p>
                )}
                <p className="mt-3.5 text-center font-sans text-[12px] text-text-muted">
                   We respect your privacy. Zero spam — only your appointment confirmation.
                </p>
              </div>
            </form>
          </div>

          {/* Contact Info Cards */}
          <div className="lg:w-[37%] w-full flex flex-col gap-3 reveal">
             <div className="bg-navy text-white rounded-xl p-6 flex flex-col gap-2">
                <Phone className="w-5 h-5 text-gold" />
                <SectionLabel>CALL US</SectionLabel>
                <a href="tel:+919822012345" className="font-sans font-bold text-[22px] text-white">+91 98220 12345</a>
                <p className="font-sans text-[13px] text-white/70">Mon – Sat : 10:00 AM – 9:00 PM</p>
             </div>

             <a href="https://wa.me/919822012345" className="bg-white rounded-xl p-6 shadow-sm border border-black/5 flex flex-col gap-2 hover:bg-slate-50 transition-colors">
                <MessageCircle className="w-5 h-5 text-teal" />
                <SectionLabel>WHATSAPP</SectionLabel>
                <h4 className="font-serif font-bold text-[18px] text-navy">Chat with our team</h4>
                <p className="font-sans text-[13px] text-text-muted">Replies typically within 30 minutes</p>
             </a>

             <a href="mailto:care@dentaland.in" className="bg-white rounded-xl p-6 shadow-sm border border-black/5 flex flex-col gap-2 hover:bg-slate-50 transition-colors">
                <Mail className="w-5 h-5 text-teal" />
                <SectionLabel>EMAIL</SectionLabel>
                <h4 className="font-serif font-bold text-[18px] text-navy">care@dentaland.in</h4>
             </a>

             <div className="bg-white rounded-xl p-6 shadow-sm border border-black/5 flex flex-col gap-2">
                <MapPin className="w-5 h-5 text-teal" />
                <SectionLabel>VISIT US</SectionLabel>
                <p className="font-sans text-[14px] text-navy leading-[1.7]">
                   Rajchhaya Apartments, Shop No. 01-02, Ground Floor, Plot No. 2, Sector 20, Sanechowk, Near Sai Hospital, Chikhali Road, Pimpri-Chinchwad, Pune — 411062
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FormInput = ({ label, ...props }: any) => (
  <div className="flex flex-col gap-1.5">
    <label className="font-sans font-medium text-[13px] text-navy">{label}</label>
    <input 
      {...props} 
      className="w-full p-3 border border-border rounded-md font-sans text-[14px] outline-none focus:border-gold focus:ring-4 focus:ring-gold/15 transition-all"
    />
  </div>
);
