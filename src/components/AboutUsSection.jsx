import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ABOUT_US_DATA } from '../data/content';

export default function AboutUsSection({ onOpenConsultation }) {
  return (
    <section id="about" className="py-24 md:py-32 bg-white border-b border-hive-borderBlue relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14">
        
        {/* Top About Us Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block">
              {ABOUT_US_DATA.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#181818] leading-tight">
              {ABOUT_US_DATA.headline}
            </h2>
            <p className="font-heading text-lg text-[#002d6d] font-semibold">
              {ABOUT_US_DATA.subheadline}
            </p>
            <p className="text-base font-sans text-[#5c6672] leading-relaxed">
              {ABOUT_US_DATA.leadParagraph}
            </p>

            {/* 3 Concept Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-hive-borderBlue">
              {ABOUT_US_DATA.conceptMetrics.map((m, idx) => (
                <div key={idx}>
                  <p className="font-heading text-sm sm:text-base font-bold text-[#002d6d]">{m.label}</p>
                  <p className="text-xs font-sans text-[#5c6672] uppercase tracking-wider mt-0.5">{m.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-hive-borderBlue shadow-subtle group">
              <img
                src={ABOUT_US_DATA.designProcessImage}
                alt="Hive Interiors Design Process"
                className="w-full h-full object-cover classic-zoom"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-[#002d6d]/90 text-white px-6 py-4 flex items-center justify-between">
                <span className="font-heading text-xs uppercase tracking-widest font-semibold">
                  Architects • Interior Designers • Engineers
                </span>
                <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core About Us Pillars (What We Do, The End Result, Functionality) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ABOUT_US_DATA.pillars.map((pillar, i) => (
            <div
              key={i}
              className="group bg-hive-iceSubtle border border-hive-borderBlue hover:border-[#002d6d] transition-all duration-500 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#002d6d]">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover classic-zoom"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-heading text-xl font-bold text-[#181818] group-hover:text-[#002d6d] transition-colors mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-sans text-[#5c6672] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>

              <div className="px-7 py-4 border-t border-hive-borderBlue/70 bg-white">
                <button
                  onClick={() => onOpenConsultation({ category: pillar.title })}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-heading font-semibold text-[#002d6d] hover:text-[#181818] transition-colors cursor-pointer"
                >
                  <span>Consult With Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
