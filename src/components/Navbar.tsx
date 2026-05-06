import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

interface NavbarProps {
  activePage: string;
  onPageChange: (page: string) => void;
  onBookClick: () => void;
}

export const Navbar = ({ activePage, onPageChange, onBookClick }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'doctors', label: 'Doctors' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'journal', label: 'Journal' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-[1000] h-16 px-[60px] flex items-center justify-between transition-all duration-200 border-b ${isScrolled ? 'bg-white/97 backdrop-blur-md border-black/5 shadow-sm' : 'bg-white/97 md:bg-white/50 border-black/5'}`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onPageChange('home')}>
        <div className="w-[38px] h-[38px] bg-navy rounded-md flex items-center justify-center">
          <span className="font-serif font-bold text-xl text-gold">D</span>
        </div>
        <div className="flex flex-col">
          <span className="font-sans font-semibold text-[15px] text-navy tracking-[0.02em] leading-tight">Dentaland</span>
          <span className="font-sans font-medium text-[8px] text-navy tracking-[0.12em] opacity-65">IMPLANT & LASER CENTRE</span>
        </div>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => onPageChange(link.id)}
            className={`font-sans font-normal text-[14px] transition-colors hover:text-gold ${activePage === link.id ? 'font-semibold text-navy' : 'text-navy'}`}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Right Actions */}
      <div className="hidden md:flex items-center gap-5">
        <div className="flex items-center gap-2.5">
          <Phone className="w-4 h-4 text-navy" />
          <span className="font-sans font-medium text-[14px] text-navy">+91 98220 12345</span>
        </div>
        <button 
          onClick={onBookClick}
          className="bg-transparent border-2 border-gold text-gold px-5 py-2 rounded-md font-sans font-semibold text-[14px] hover:bg-gold hover:text-navy transition-colors"
        >
          Book Free Consultation
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden text-navy" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
        {isMobileMenuOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-lg border-t md:hidden flex flex-col p-6 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onPageChange(link.id);
                setIsMobileMenuOpen(false);
              }}
              className={`py-4 text-left font-sans text-lg border-b border-black/5 last:border-none ${activePage === link.id ? 'font-bold text-navy' : 'text-navy'}`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => {
              onBookClick();
              setIsMobileMenuOpen(false);
            }}
            className="mt-4 bg-gold text-navy py-4 rounded-md font-sans font-semibold text-lg"
          >
            Book Free Consultation
          </button>
        </div>
      )}
    </nav>
  );
};
