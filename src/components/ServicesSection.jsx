import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INTERIOR_SERVICES } from '../data/content';

export default function ServicesSection({ onOpenConsultation }) {
  return (
    <section id="services" className="py-24 md:py-32 bg-white border-b border-hive-borderBlue relative overflow-hidden">
      {/* Subtle Transparent Background Image from hiveinteriors.in */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
        style={{ backgroundImage: "url('https://hiveinteriors.in/wp-content/uploads/2017/05/bg-services.jpg')" }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-2">
            OUR SERVICES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#181818] leading-tight">
            Services We Can Offer You
          </h2>
          <p className="text-base font-sans text-[#5c6672] mt-4 leading-relaxed">
            Comprehensive modular manufacturing and interior execution covering kitchens, wardrobes, TV units, appliances, false ceilings, lightings, and painting.
          </p>
        </div>

        {/* 8-Service Grid matching hiveinteriors.in */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INTERIOR_SERVICES.map((srv) => (
            <div
              key={srv.id}
              onClick={() => onOpenConsultation({ category: srv.title })}
              className="group bg-white border border-hive-borderBlue hover:border-[#002d6d] transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer shadow-sm hover:shadow-luxury"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#002d6d]">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover classic-zoom"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-bold text-[#181818] group-hover:text-[#002d6d] transition-colors mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs font-sans text-[#5c6672] leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 border-t border-hive-borderBlue/70 bg-hive-ice flex items-center justify-between text-[11px] font-heading font-semibold uppercase tracking-wider text-[#002d6d]">
                <span>Find Out More</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
