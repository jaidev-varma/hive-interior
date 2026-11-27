import React from 'react';
import { MapPin, Clock, MessageSquare, Phone, Mail, Check } from 'lucide-react';
import { HYDERABAD_STUDIO, BRAND } from '../data/content';

export default function ExperienceStudios({ onOpenConsultation }) {

  return (
    <section id="studio" className="py-24 md:py-32 bg-white border-t border-hive-borderBlue relative overflow-hidden">
      {/* Subtle Transparent Map Background Image from hiveinteriors.in */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
        style={{ backgroundImage: "url('https://hiveinteriors.in/wp-content/uploads/2017/05/bg-map.jpg')" }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-2">
            CONTACT US
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#181818] leading-tight">
            {HYDERABAD_STUDIO.title}
          </h2>
          <p className="text-base font-sans text-[#5c6672] mt-4 leading-relaxed">
            {HYDERABAD_STUDIO.tagline}
          </p>
        </div>

        {/* Studio Showcase Card */}
        <div className="bg-hive-iceSubtle border border-hive-borderBlue grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-subtle">
          
          {/* Studio Image Column */}
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#002d6d] min-h-[380px]">
            <img
              src={HYDERABAD_STUDIO.showroomImage}
              alt="Hive Interiors Hyderabad Studio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001638]/85 via-transparent to-transparent opacity-70" />

            <div className="absolute bottom-6 left-6 text-white">
              <span className="text-xs uppercase tracking-widest text-white/80 font-heading block mb-1">
                Prashanth Hills, Khajaguda, Hyderabad
              </span>
              <h3 className="font-heading text-2xl font-bold text-white">
                Experience Center
              </h3>
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-between bg-white">
            <div className="space-y-5">
              <div>
                <span className="text-[10px] uppercase tracking-widest-xl text-[#002d6d] font-heading font-bold block mb-1">
                  Studio Address
                </span>
                <p className="text-sm font-sans text-[#181818] font-medium flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#002d6d] flex-shrink-0 mt-0.5" />
                  <span>{HYDERABAD_STUDIO.address}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest-xl text-[#002d6d] font-heading font-bold block mb-1">
                    Call Us Now
                  </span>
                  <a href={`tel:${HYDERABAD_STUDIO.phone}`} className="text-sm font-sans text-[#181818] hover:text-[#002d6d] font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#002d6d]" />
                    <span>{HYDERABAD_STUDIO.phone}</span>
                  </a>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest-xl text-[#002d6d] font-heading font-bold block mb-1">
                    Email Us
                  </span>
                  <a href={`mailto:${HYDERABAD_STUDIO.email}`} className="text-sm font-sans text-[#181818] hover:text-[#002d6d] font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#002d6d]" />
                    <span>{HYDERABAD_STUDIO.email}</span>
                  </a>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest-xl text-[#002d6d] font-heading font-bold block mb-1">
                  Visiting Hours
                </span>
                <p className="text-sm font-sans text-[#181818] font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#002d6d] flex-shrink-0" />
                  <span>{HYDERABAD_STUDIO.hours}</span>
                </p>
              </div>

              <div className="pt-2 border-t border-hive-borderBlue">
                <span className="text-[10px] uppercase tracking-widest-xl text-[#5c6672] font-heading font-semibold block mb-2">
                  Inside the Studio:
                </span>
                <div className="space-y-2">
                  {HYDERABAD_STUDIO.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#5c6672] font-sans">
                      <Check className="w-3.5 h-3.5 text-[#002d6d] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-8 border-t border-hive-borderBlue mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onOpenConsultation()}
                className="px-6 py-3.5 bg-[#002d6d] text-white text-xs uppercase tracking-widest font-heading font-semibold hover:bg-[#181818] transition-colors cursor-pointer text-center"
              >
                Book Studio Visit
              </button>
              
              <a
                href={`https://wa.me/${BRAND.mobile.replace(/[^0-9]/g, '')}?text=Hi%20Hive%20Interiors,%20I%20would%20like%20to%20discuss%20an%20interior%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 border border-[#002d6d] text-[#002d6d] text-xs uppercase tracking-widest font-heading font-semibold hover:bg-[#002d6d] hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
