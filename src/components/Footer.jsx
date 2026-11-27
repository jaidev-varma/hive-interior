import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND } from '../data/content';

export default function Footer({ onOpenConsultation }) {
  return (
    <footer className="bg-[#f4f7fb] text-[#181818] border-t border-[#d5dfed] relative overflow-hidden">
      {/* Subtle Transparent Footer Background Image from hiveinteriors.in */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
        style={{ backgroundImage: "url('https://hiveinteriors.in/wp-content/uploads/2017/05/bg-footer.jpg')" }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 py-16 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-14">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <img
              src={BRAND.logo}
              alt="Hive Interiors"
              className="h-12 w-auto object-contain"
            />
            <p className="text-sm font-sans text-[#5c6672] leading-relaxed max-w-sm pt-2">
              We are on the mission to push Interior designing to the limits of what is possible. Every project is executed with each detail tailored to your vision.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3 text-xs uppercase tracking-widest font-heading font-semibold text-[#5c6672]">
            <span className="text-xs uppercase tracking-widest text-[#002d6d] font-bold block mb-4">
              Quick Links
            </span>
            <div><a href="#" className="hover:text-[#002d6d] transition-colors">Home</a></div>
            <div><a href="#about" className="hover:text-[#002d6d] transition-colors">About Us</a></div>
            <div><a href="#services" className="hover:text-[#002d6d] transition-colors">Services</a></div>
            <div><a href="#gallery" className="hover:text-[#002d6d] transition-colors">Gallery</a></div>
            <div><a href="#studio" className="hover:text-[#002d6d] transition-colors">Contact</a></div>
          </div>

          {/* Studio Contact */}
          <div className="lg:col-span-4 space-y-3 text-sm font-sans text-[#5c6672]">
            <span className="text-xs uppercase tracking-widest font-heading font-bold text-[#002d6d] block mb-4">
              Studio
            </span>
            <p className="flex items-start gap-2.5 text-[#181818]">
              <MapPin className="w-4 h-4 text-[#002d6d] flex-shrink-0 mt-0.5" />
              <span>{BRAND.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#002d6d] flex-shrink-0" />
              <a href={`tel:${BRAND.phone}`} className="text-[#181818] hover:text-[#002d6d] font-medium">{BRAND.phone}</a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#002d6d] flex-shrink-0" />
              <a href={`mailto:${BRAND.email}`} className="text-[#181818] hover:text-[#002d6d] font-medium">{BRAND.email}</a>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#002d6d] flex-shrink-0" />
              <span>{BRAND.hours}</span>
            </p>
            <div className="pt-2 flex items-center gap-5">
              <button
                onClick={onOpenConsultation}
                className="text-xs uppercase tracking-widest font-heading font-bold text-[#002d6d] underline underline-offset-4 hover:text-[#181818] transition-colors cursor-pointer"
              >
                Book Studio Appointment &rarr;
              </button>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest font-heading font-semibold text-[#5c6672] hover:text-[#002d6d]"
              >
                Instagram
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[#d5dfed] flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-[#5c6672] gap-4">
          <p>© {new Date().getFullYear()} Hive Interiors. All Rights Reserved.</p>
          <span>Prashanth Hills, Khajaguda, Hyderabad</span>
        </div>

      </div>
    </footer>
  );
}
