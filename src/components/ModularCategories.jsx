import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MODULAR_CATEGORIES } from '../data/content';

export default function ModularCategories({ onOpenConsultation }) {
  return (
    <section id="modules" className="py-24 md:py-32 bg-white border-b border-hive-borderBlue relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14">
        
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-3">
            Factory-Crafted Modular Solutions
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-[#181818] font-bold tracking-wide leading-tight">
            Signature Interior Modules
          </h2>
          <p className="text-[#5c6672] font-sans mt-4 text-base leading-relaxed">
            Precision-engineered modular kitchens, wardrobes, TV units, and modular units tailored for Hyderabad homes.
          </p>
        </div>

        {/* 4-Module Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MODULAR_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onOpenConsultation({ category: cat.title })}
              className="group bg-white border border-hive-lightBlue hover:border-hive-navy transition-all duration-500 cursor-pointer flex flex-col justify-between shadow-subtle overflow-hidden"
            >
              <div>
                {/* Interior Module Photo */}
                <div className="relative aspect-[16/10] overflow-hidden bg-hive-navy">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover classic-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hive-darkest/75 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-500" />
                </div>

                {/* Module Details */}
                <div className="p-8">
                  <span className="text-[10px] uppercase tracking-widest-xl text-hive-sky font-sans font-medium block mb-1.5">
                    {cat.subtitle}
                  </span>
                  <h3 className="font-classic text-2xl text-hive-navy group-hover:text-hive-electric transition-colors mb-3">
                    {cat.title}
                  </h3>
                  <p className="text-xs font-sans text-hive-platinum font-light leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-8 py-4 bg-hive-ice border-t border-hive-borderBlue/60 flex items-center justify-between text-xs font-sans text-hive-navy font-medium">
                <span className="uppercase tracking-widest text-[10px]">Customize {cat.title}</span>
                <ArrowUpRight className="w-4 h-4 text-hive-navy group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
