import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { STUDIO_STANDARDS } from '../data/content';

export default function StudioStandards() {
  return (
    <section className="py-24 md:py-28 bg-white text-[#181818] border-y border-hive-borderBlue relative overflow-hidden">
      {/* Subtle Transparent Background Image from hiveinteriors.in */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: "url('https://hiveinteriors.in/wp-content/uploads/2016/07/bg-clients.jpg')" }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-hive-borderBlue pb-8 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-3">
              The Hive Quality Promise
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-[#181818] font-bold tracking-wide">
              Factory Precision. Studio Craft.
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3 bg-[#f4f7fb] border border-[#d5dfed] text-xs font-sans text-[#002d6d] font-medium">
            <ShieldCheck className="w-5 h-5 text-[#002d6d] flex-shrink-0" />
            <span>ISO Certified Hyderabad Manufacturing Facility</span>
          </div>
        </div>

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STUDIO_STANDARDS.map((item) => (
            <div
              key={item.number}
              className="p-8 border border-hive-borderBlue bg-[#f9fbfd] hover:border-[#002d6d] hover:bg-white transition-all duration-300 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-heading text-3xl font-bold text-[#002d6d]/25">{item.number}</span>
                  <span className="text-[10px] uppercase tracking-widest text-[#002d6d] font-heading font-semibold border border-[#002d6d]/25 bg-white px-2.5 py-0.5">
                    {item.metric}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-[#181818] mb-3">
                  {item.title}
                </h3>

                <p className="text-xs font-sans text-[#5c6672] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
