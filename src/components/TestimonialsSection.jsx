import React from 'react';
import { Star, Quote, Award, Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export default function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-hive-iceSubtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[1.5px] bg-hive-sapphire"></span>
            <span className="text-xs uppercase tracking-widest-2xl text-hive-sapphire font-semibold">
              Client &amp; Architect Endorsements
            </span>
            <span className="w-6 h-[1.5px] bg-hive-sapphire"></span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-hive-navy mb-4">
            Trusted by Connoisseurs of Design
          </h2>
          <p className="text-hive-deep/70 font-light text-base leading-relaxed">
            From prominent industrialist estates in Mumbai to award-winning architectural practices across South Asia.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-hive-lightBlue p-8 rounded-sm shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-6 text-hive-accentGold">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-hive-accentGold text-hive-accentGold" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-hive-lightBlue mb-4" />

                <p className="text-hive-deep/80 text-sm font-light leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
              </div>

              <div className="pt-6 border-t border-hive-lightBlue/60">
                <h4 className="font-serif text-lg text-hive-navy font-medium">
                  {t.name}
                </h4>
                <p className="text-xs text-hive-sapphire font-medium">
                  {t.title} • {t.city}
                </p>
                <p className="text-[10px] text-hive-platinum uppercase tracking-wider mt-1">
                  {t.project}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Press Badges Strip */}
        <div className="p-8 bg-white border border-hive-lightBlue rounded-sm flex flex-wrap items-center justify-around gap-8 text-center text-hive-platinum">
          <div>
            <p className="font-serif text-xl text-hive-navy font-medium">ARCHITECTURAL DIGEST</p>
            <span className="text-[10px] uppercase tracking-widest text-hive-platinum">Top Luxury Atelier 2025</span>
          </div>
          <div className="w-[1px] h-8 bg-hive-lightBlue hidden md:block"></div>
          <div>
            <p className="font-serif text-xl text-hive-navy font-medium">ELLE DECOR</p>
            <span className="text-[10px] uppercase tracking-widest text-hive-platinum">Best Kitchen Architecture</span>
          </div>
          <div className="w-[1px] h-8 bg-hive-lightBlue hidden md:block"></div>
          <div>
            <p className="font-serif text-xl text-hive-navy font-medium">GERMAN DESIGN COUNCIL</p>
            <span className="text-[10px] uppercase tracking-widest text-hive-platinum">Precision Engineering Partner</span>
          </div>
          <div className="w-[1px] h-8 bg-hive-lightBlue hidden md:block"></div>
          <div>
            <p className="font-serif text-xl text-hive-navy font-medium">FORBES INDIA</p>
            <span className="text-[10px] uppercase tracking-widest text-hive-platinum">Next Generation Living Spaces</span>
          </div>
        </div>

      </div>
    </section>
  );
}

