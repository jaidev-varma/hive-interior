import React from 'react';
import { ShieldCheck, Cpu, Wrench, Droplets, CheckCircle, ArrowRight, Award } from 'lucide-react';
import { ENGINEERING_PILLARS } from '../data/content';

export default function GermanEngineering({ onOpenConsultation }) {
  return (
    <section id="engineering" className="py-24 md:py-32 bg-hive-navy text-white relative overflow-hidden">
      {/* Subtle Engineering Grid Blueprint Texture in the Background */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 border-b border-white/10 pb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-[1.5px] bg-hive-sky"></span>
              <span className="text-xs uppercase tracking-widest-2xl text-hive-sky font-semibold">
                Nolte &amp; Würfel Standard
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white">
              The Science of German Craftsmanship
            </h2>
            <p className="text-hive-platinum font-light mt-4 max-w-xl text-base leading-relaxed">
              True luxury is measured in tenths of a millimeter. Every Hive kitchen, dressing suite, and architectural cabinet is built to outlast decades of daily living.
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex items-center gap-4 bg-hive-midnight/60 border border-white/10 px-6 py-4 rounded-sm backdrop-blur-md">
            <Award className="w-8 h-8 text-hive-accentGold flex-shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-hive-sky font-semibold">Quality Seal</p>
              <p className="text-sm font-medium text-white">10-Year Comprehensive Warranty</p>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {ENGINEERING_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-hive-darkest/60 border border-white/10 p-8 rounded-sm hover:border-hive-electric/60 hover:bg-hive-midnight/40 transition-all duration-500 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-4xl text-hive-sky/40 group-hover:text-hive-sky transition-colors">
                    {pillar.number}
                  </span>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-hive-platinum px-2.5 py-1 bg-white/5 rounded-full">
                    {pillar.metric}
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-white mb-2 group-hover:text-hive-sky transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-xs uppercase tracking-widest text-hive-sky font-medium mb-4">
                  {pillar.subtitle}
                </p>

                <p className="text-sm text-hive-platinum/80 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-hive-sky">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Certified Factory Calibration</span>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Specification Comparison Card (Nolte & Scasa Benchmark) */}
        <div className="bg-gradient-to-r from-hive-midnight via-hive-navy to-hive-midnight border border-white/15 p-8 md:p-12 rounded-sm shadow-luxury-dark">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest-xl text-hive-accentGold font-semibold">
                Rigorous Testing Protocols
              </span>
              <h3 className="font-serif text-3xl text-white">
                Built for Generations, Not Just Years
              </h3>
              <p className="text-sm text-hive-platinum font-light leading-relaxed">
                We subject our drawers to 50kg loads over 200,000 cycles, and test all edges in 95% relative tropical humidity chambers.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-6 bg-hive-darkest/70 border border-white/10 rounded-sm">
                <p className="font-serif text-3xl text-white mb-1">200,000</p>
                <p className="text-xs uppercase tracking-wider text-hive-sky mb-2">Cycle Tested</p>
                <p className="text-[11px] text-hive-platinum">Equivalent to 25+ years of active kitchen opening</p>
              </div>

              <div className="p-6 bg-hive-darkest/70 border border-white/10 rounded-sm">
                <p className="font-serif text-3xl text-white mb-1">±0.1 mm</p>
                <p className="text-xs uppercase tracking-wider text-hive-sky mb-2">CNC Tolerance</p>
                <p className="text-[11px] text-hive-platinum">Laser aligned joinery with zero visible gaps</p>
              </div>

              <div className="p-6 bg-hive-darkest/70 border border-white/10 rounded-sm">
                <p className="font-serif text-3xl text-white mb-1">ZERO VOC</p>
                <p className="text-xs uppercase tracking-wider text-hive-sky mb-2">Clean Air Grade</p>
                <p className="text-[11px] text-hive-platinum">Certified non-toxic adhesives and bio lacquers</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

