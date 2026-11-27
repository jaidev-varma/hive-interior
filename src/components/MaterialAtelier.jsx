import React, { useState } from 'react';
import { MATERIALS } from '../data/content';

export default function MaterialAtelier({ onOpenConsultation }) {
  const [activeMaterial, setActiveMaterial] = useState(MATERIALS[0]);

  return (
    <section id="materials" className="py-24 md:py-32 bg-[#f9fbfd] text-[#181818] border-b border-hive-borderBlue relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-3">
            Interior Finishes &amp; Textures
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-[#181818] leading-tight">
            The Material &amp; Finish Library
          </h2>
          <p className="text-[#5c6672] font-sans mt-4 text-base leading-relaxed">
            Explore over 200 curated finishes at our Khajaguda studio — from matte PU lacquers and Calacatta quartz to fluted tinted glass and brushed aluminum profiles.
          </p>
        </div>

        {/* Material Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {MATERIALS.map((mat) => (
            <div
              key={mat.id}
              onClick={() => setActiveMaterial(mat)}
              className={`p-8 border transition-all duration-300 cursor-pointer flex flex-col justify-between h-80 bg-white ${
                activeMaterial.id === mat.id
                  ? 'border-[#002d6d] shadow-subtle ring-1 ring-[#002d6d]'
                  : 'border-hive-borderBlue hover:border-[#002d6d]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] uppercase tracking-widest text-[#002d6d] font-heading font-semibold">
                    {mat.category}
                  </span>
                  <div
                    className="w-6 h-6 rounded-full border border-[#d5dfed] shadow-sm"
                    style={{ backgroundColor: mat.hex }}
                  />
                </div>

                <h3 className="font-heading text-xl font-bold text-[#181818] mb-3">
                  {mat.name}
                </h3>

                <p className="text-xs font-sans text-[#5c6672] leading-relaxed">
                  {mat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-hive-borderBlue text-[10px] uppercase tracking-widest font-heading font-semibold text-[#002d6d]">
                {activeMaterial.id === mat.id ? 'Selected Finish' : 'Inspect Finish'}
              </div>
            </div>
          ))}
        </div>

        {/* Studio Material Bar */}
        <div className="p-10 md:p-12 border border-hive-borderBlue bg-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-subtle">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-[#181818] mb-2">
              Explore Our Physical Material Library
            </h3>
            <p className="text-sm text-[#5c6672] font-sans leading-relaxed">
              Experience the matte PU textures, genuine quartz slabs, and fluted glass shutters in person at our studio.
            </p>
          </div>

          <button
            onClick={() => onOpenConsultation({ material: activeMaterial.name })}
            className="px-8 py-3.5 bg-[#002d6d] text-white hover:bg-[#181818] text-xs uppercase tracking-widest-xl font-heading font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Schedule Material Review
          </button>
        </div>

      </div>
    </section>
  );
}
