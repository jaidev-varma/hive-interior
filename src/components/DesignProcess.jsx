import React from 'react';
import { DESIGN_PROCESS } from '../data/content';

export default function DesignProcess({ onOpenConsultation }) {
  return (
    <section id="process" className="py-24 md:py-32 bg-white text-[#181818] border-t border-hive-borderBlue relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-3">
            HOW DO WE DO IT
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-[#181818] leading-tight">
            Our Design Process
          </h2>
          <p className="text-[#5c6672] font-sans mt-4 text-base leading-relaxed">
            A transparent, structured journey from initial concept at our Khajaguda studio to factory fabrication and white-glove installation.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {DESIGN_PROCESS.map((p) => (
            <div
              key={p.step}
              className="p-8 border border-hive-borderBlue bg-[#f9fbfd] hover:border-[#002d6d] hover:bg-white flex flex-col justify-between h-72 transition-all duration-300 shadow-sm"
            >
              <div>
                <span className="font-heading text-3xl font-bold text-[#002d6d]/30 block mb-4">
                  {p.step}
                </span>

                <h3 className="font-heading text-xl font-bold text-[#181818] mb-3">
                  {p.title}
                </h3>

                <p className="text-xs font-sans text-[#5c6672] leading-relaxed">
                  {p.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-hive-borderBlue text-[10px] uppercase tracking-widest font-heading font-semibold text-[#002d6d]">
                Phase {p.step} of 04
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="p-8 md:p-12 border border-hive-borderBlue bg-[#f4f7fb] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-heading text-2xl font-bold text-[#181818] mb-1">
              Ready to begin your interior transformation?
            </h4>
            <p className="text-sm text-[#5c6672] font-sans">
              Visit our studio at Prashanth Hills, Khajaguda, Hyderabad to explore material finishes in person.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-8 py-3.5 bg-[#002d6d] text-white hover:bg-[#181818] text-xs uppercase tracking-widest-xl font-heading font-semibold transition-colors whitespace-nowrap cursor-pointer shadow-subtle"
          >
            Start Your Project
          </button>
        </div>

      </div>
    </section>
  );
}
