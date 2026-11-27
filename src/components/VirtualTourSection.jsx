import React, { useState } from 'react';
import { Compass, Eye, Sparkles, Plus, Check, ChevronRight, Volume2, Maximize } from 'lucide-react';

export default function VirtualTourSection({ onOpenConsultation }) {
  const [activeHotspot, setActiveHotspot] = useState(null);

  const hotspots = [
    {
      id: 1,
      x: '38%',
      y: '54%',
      title: 'Monolithic Waterfall Quartzite Island',
      description: 'Bookmatched Brazilian quartzite with concealed induction cooking & flush power popups.',
      spec: 'Seamless 40mm Mitered Edge • Zero Seams'
    },
    {
      id: 2,
      x: '62%',
      y: '42%',
      title: 'Sensory Midnight Glass Pantry',
      description: 'Concealed motorized pocket doors revealing internal coffee atelier and spice library.',
      spec: 'Blum Servo-Drive Motion • Smoked Glass'
    },
    {
      id: 3,
      x: '78%',
      y: '68%',
      title: 'Integrated Sommelier Wine Column',
      description: 'Dual-zone climate chamber with vibration-dampened beechwood racks and UV filter glass.',
      spec: '5°C to 18°C Independent Precision Zones'
    },
    {
      id: 4,
      x: '20%',
      y: '40%',
      title: 'Acoustic Fluted Ceiling & Lighting Plenums',
      description: 'Concealed architectural cove lighting calibrated to circadian 2700K–4000K daylight cycle.',
      spec: 'Lutron Homeworks Integration'
    }
  ];

  return (
    <section id="virtual-tour" className="py-24 md:py-32 bg-hive-darkest text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-hive-sky animate-spin" style={{ animationDuration: '12s' }} />
            <span className="text-xs uppercase tracking-widest-2xl text-hive-sky font-semibold">
              Interactive 360° Walkthrough
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white mb-4">
            Experience The Flagship Studio
          </h2>
          <p className="text-hive-platinum font-light text-base leading-relaxed">
            Take a digital stroll through our flagship experience center. Click the glowing architectural hotspots to reveal the engineering secrets inside.
          </p>
        </div>

        {/* 360 Virtual Viewport Container */}
        <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-sm overflow-hidden border border-white/15 shadow-luxury-dark bg-hive-navy group">
          {/* Main Panoramic Background Image */}
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85"
            alt="Virtual Showroom Tour"
            className="w-full h-full object-cover transition-transform duration-[4000ms] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-hive-darkest/90 via-transparent to-hive-darkest/40" />

          {/* Interactive Hotspots */}
          {hotspots.map((spot) => (
            <div
              key={spot.id}
              style={{ left: spot.x, top: spot.y }}
              className="absolute z-20 transform -translate-x-1/2 -translate-y-1/2"
            >
              <button
                onClick={() => setActiveHotspot(activeHotspot?.id === spot.id ? null : spot)}
                aria-label={spot.title}
                className="relative group/btn cursor-pointer"
              >
                {/* Glowing Radar Pulse Effect */}
                <span className="absolute -inset-3 rounded-full bg-hive-sky/40 animate-ping"></span>
                <span className="relative w-9 h-9 rounded-full bg-hive-navy/90 border-2 border-hive-sky text-white flex items-center justify-center shadow-glow-blue hover:scale-110 transition-transform">
                  <Plus className="w-4 h-4 text-hive-sky" />
                </span>
              </button>

              {/* Hotspot Info Popup Tooltip */}
              {activeHotspot?.id === spot.id && (
                <div className="absolute left-1/2 -translate-x-1/2 bottom-12 w-72 md:w-80 bg-hive-darkest/95 backdrop-blur-xl border border-hive-sky/40 p-5 rounded-sm shadow-2xl z-30 animate-slide-up text-left">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-widest text-hive-sky font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      Architectural Detail
                    </span>
                    <button 
                      onClick={() => setActiveHotspot(null)}
                      className="text-white/60 hover:text-white text-xs"
                    >
                      ✕
                    </button>
                  </div>
                  <h4 className="font-serif text-lg text-white mb-1.5 leading-snug">
                    {spot.title}
                  </h4>
                  <p className="text-xs text-hive-platinum font-light leading-relaxed mb-3">
                    {spot.description}
                  </p>
                  <div className="p-2 bg-hive-midnight/70 rounded text-[10px] text-hive-sky font-mono border border-white/5">
                    {spot.spec}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Viewport Floating Controls Bar */}
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-white z-10 pointer-events-none">
            <div className="flex items-center gap-2 bg-hive-darkest/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 pointer-events-auto">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[11px] uppercase tracking-widest">Live 3D Panoramic Engine Active</span>
            </div>

            <div className="hidden sm:flex items-center gap-3 bg-hive-darkest/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 pointer-events-auto">
              <span className="text-[11px] text-hive-platinum">Click any glowing marker to inspect joinery</span>
            </div>
          </div>
        </div>

        {/* Callout Strip Underneath */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 bg-hive-navy/60 border border-white/10 rounded-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-hive-electric/20 border border-hive-electric flex items-center justify-center text-hive-sky flex-shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-xl text-white">Prefer an in-person physical walkthrough?</h4>
              <p className="text-xs text-hive-platinum font-light">Experience the materials and silent glides at one of our 18+ luxury experience studios.</p>
            </div>
          </div>

          <a
            href="#studios"
            className="px-6 py-3 bg-hive-electric hover:bg-hive-sapphire text-white text-xs uppercase tracking-widest font-semibold rounded-sm transition-all shadow-glow-blue whitespace-nowrap cursor-pointer"
          >
            Locate Nearest Studio
          </a>
        </div>

      </div>
    </section>
  );
}

