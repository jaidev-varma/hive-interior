import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SPACES } from '../data/content';

export default function CuratedCollections({ onOpenConsultation }) {
  const [activeSpace, setActiveSpace] = useState(SPACES[0]);

  return (
    <section id="spaces" className="py-28 md:py-36 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] uppercase tracking-widest-3xl text-hive-sky font-sans font-medium block mb-3">
            Custom Joinery &amp; Millwork
          </span>
          <h2 className="font-classic text-3xl sm:text-4xl md:text-5xl text-hive-navy font-normal tracking-wide leading-tight">
            Kitchens, TV Units &amp; Wardrobes
          </h2>
          <p className="text-hive-platinum font-sans font-light mt-4 text-base leading-relaxed">
            Every modular kitchen island, acoustic TV unit, and walk-in wardrobe is precision-engineered at our German factory line and customized for luxury homes in Hyderabad.
          </p>
        </div>

        {/* Space Selector Tabs */}
        <div className="flex items-center gap-6 md:gap-10 border-b border-hive-borderBlue pb-4 mb-16 overflow-x-auto scrollbar-none">
          {SPACES.map((space) => (
            <button
              key={space.id}
              onClick={() => setActiveSpace(space)}
              className={`text-xs uppercase tracking-widest-xl font-sans pb-3 transition-colors duration-300 relative whitespace-nowrap cursor-pointer ${
                activeSpace.id === space.id
                  ? 'text-hive-navy font-medium'
                  : 'text-hive-platinum/60 hover:text-hive-navy'
              }`}
            >
              {space.category}
              {activeSpace.id === space.id && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-hive-navy"></span>
              )}
            </button>
          ))}
        </div>

        {/* Selected Space Feature Exhibition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Large Interior Photo */}
          <div className="lg:col-span-8 group overflow-hidden bg-hive-ice border border-hive-lightBlue">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={activeSpace.image}
                alt={activeSpace.title}
                className="w-full h-full object-cover classic-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hive-darkest/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-700" />
            </div>
          </div>

          {/* Editorial Space Narrative */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-widest-2xl text-hive-sky font-sans font-medium block mb-1">
                {activeSpace.scope}
              </span>
              <h3 className="font-classic text-2xl sm:text-3xl text-hive-navy font-normal leading-snug">
                {activeSpace.title}
              </h3>
            </div>

            <p className="text-sm font-sans text-hive-platinum font-light leading-relaxed">
              {activeSpace.description}
            </p>

            {/* Joinery Specs */}
            <div className="space-y-2 pt-2 border-t border-hive-borderBlue/70">
              {activeSpace.specs && activeSpace.specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-sans text-hive-navy">
                  <Check className="w-3.5 h-3.5 text-hive-sky flex-shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-hive-borderBlue">
              <button
                onClick={() => onOpenConsultation(activeSpace)}
                className="inline-flex items-center gap-3 text-xs uppercase tracking-widest-2xl text-hive-navy hover:text-hive-electric transition-colors py-2 font-sans font-medium cursor-pointer group"
              >
                <span>Customize This Interior</span>
                <ArrowUpRight className="w-4 h-4 text-hive-navy group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>

        {/* Secondary Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 pt-16 border-t border-hive-borderBlue">
          {SPACES.filter(s => s.id !== activeSpace.id).slice(0, 3).map((space) => (
            <div
              key={space.id}
              onClick={() => setActiveSpace(space)}
              className="group cursor-pointer space-y-4"
            >
              <div className="aspect-[4/3] overflow-hidden bg-hive-ice border border-hive-lightBlue relative">
                <img
                  src={space.image}
                  alt={space.title}
                  className="w-full h-full object-cover classic-zoom"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest-xl text-hive-platinum block">
                  {space.category}
                </span>
                <h4 className="font-classic text-lg text-hive-navy group-hover:text-hive-electric transition-colors mt-0.5">
                  {space.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
