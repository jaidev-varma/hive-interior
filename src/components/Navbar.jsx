import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { BRAND } from '../data/content';

export default function Navbar({ onOpenConsultation }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-[#002d6d]/10 ${
          scrolled ? 'py-2.5 shadow-subtle' : 'py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 flex items-center justify-between gap-6">
          
          {/* Exact Brand Logo from hiveinteriors.in on crisp white header */}
          <a href="#" className="flex items-center gap-3 flex-shrink-0">
            <img
              src={BRAND.logo}
              alt="Hive Interiors"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </a>

          {/* Exact Navigation Menu from hiveinteriors.in */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs uppercase tracking-widest font-heading font-semibold">
            <a href="#" className="text-[#181818] hover:text-[#002d6d] transition-colors whitespace-nowrap">
              Home
            </a>
            <a href="#about" className="text-[#181818] hover:text-[#002d6d] transition-colors whitespace-nowrap">
              About Us
            </a>
            <a href="#services" className="text-[#181818] hover:text-[#002d6d] transition-colors whitespace-nowrap">
              Services
            </a>
            <a href="#gallery" className="text-[#181818] hover:text-[#002d6d] transition-colors whitespace-nowrap">
              Gallery
            </a>
            <a href="#studio" className="text-[#181818] hover:text-[#002d6d] transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>

          {/* Right CTA */}
          <div className="hidden sm:flex items-center flex-shrink-0">
            <button
              onClick={() => onOpenConsultation()}
              className="px-6 py-2.5 text-xs uppercase tracking-widest font-heading font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap bg-[#002d6d] text-white hover:bg-[#181818]"
            >
              Book Studio Visit
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#002d6d] hover:bg-[#f4f7fb] transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Solid Crisp White Mobile Drawer (rendered outside header so fixed positioning covers full viewport) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[64px] bottom-0 z-50 bg-white p-6 sm:p-8 flex flex-col justify-between overflow-y-auto border-t border-[#d5dfed] shadow-2xl">
          <div>
            <span className="text-[10px] uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-4">
              Menu
            </span>

            <nav className="flex flex-col text-sm uppercase tracking-widest font-heading font-bold">
              <a
                href="#"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#181818] hover:text-[#002d6d] py-4 border-b border-[#d5dfed] flex items-center justify-between"
              >
                <span>Home</span>
                <ArrowRight className="w-4 h-4 text-[#002d6d]" />
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#181818] hover:text-[#002d6d] py-4 border-b border-[#d5dfed] flex items-center justify-between"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4 text-[#002d6d]" />
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#181818] hover:text-[#002d6d] py-4 border-b border-[#d5dfed] flex items-center justify-between"
              >
                <span>Services</span>
                <ArrowRight className="w-4 h-4 text-[#002d6d]" />
              </a>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#181818] hover:text-[#002d6d] py-4 border-b border-[#d5dfed] flex items-center justify-between"
              >
                <span>Gallery</span>
                <ArrowRight className="w-4 h-4 text-[#002d6d]" />
              </a>
              <a
                href="#studio"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#181818] hover:text-[#002d6d] py-4 border-b border-[#d5dfed] flex items-center justify-between"
              >
                <span>Contact</span>
                <ArrowRight className="w-4 h-4 text-[#002d6d]" />
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-[#d5dfed] space-y-4 mt-6">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-4 bg-[#002d6d] hover:bg-[#181818] text-white text-xs uppercase tracking-widest font-heading font-bold transition-colors cursor-pointer"
            >
              Book Studio Visit
            </button>

            <div className="space-y-2 text-xs font-sans text-[#5c6672] bg-[#f4f7fb] p-4 border border-[#d5dfed]">
              <p className="flex items-center gap-2 text-[#181818] font-medium">
                <Phone className="w-3.5 h-3.5 text-[#002d6d]" />
                <span>{BRAND.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#002d6d]" />
                <span>{BRAND.email}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#002d6d] flex-shrink-0 mt-0.5" />
                <span>Prashanth Hills, Khajaguda, Hyderabad 500032</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
