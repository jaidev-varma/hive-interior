import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/content';

export default function HeroSlider({ onOpenConsultation }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full h-[92vh] min-h-[640px] bg-white overflow-hidden pt-16">
      {/* Background Slides with Bright White Editorial Overlay */}
      {HERO_SLIDES.map((s, index) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[9000ms] ease-out"
            style={{
              backgroundImage: `url(${s.image})`,
              transform: index === currentSlide ? 'scale(1.05)' : 'scale(1.0)',
            }}
          />
          {/* Clean Translucent White Theme Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/65 to-white/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-white/30" />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-6 sm:px-10 md:px-14 flex flex-col justify-center">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-[2px] bg-[#002d6d]"></span>
            <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold">
              {slide.tag}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-[#181818] leading-[1.12] mb-6">
            {slide.title}
          </h1>

          <p className="text-base sm:text-lg text-[#5c6672] font-sans leading-relaxed max-w-xl mb-10">
            {slide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-4 bg-[#002d6d] hover:bg-[#181818] text-white text-xs uppercase tracking-widest-xl font-heading font-bold transition-all duration-300 flex items-center gap-3 cursor-pointer shadow-subtle"
            >
              <span>{slide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#gallery"
              className="px-7 py-4 bg-white/90 border border-[#002d6d] hover:bg-[#002d6d] hover:text-white text-[#002d6d] text-xs uppercase tracking-widest-xl font-heading font-semibold transition-all duration-300"
            >
              View Gallery
            </a>
          </div>
        </div>
      </div>

      {/* Slide Controls */}
      <div className="absolute z-20 bottom-10 right-6 sm:right-10 md:right-14 flex items-center gap-6">
        <div className="flex items-center space-x-2 text-[#181818] font-heading text-sm tracking-widest bg-white/90 px-3 py-1.5 border border-[#d5dfed]">
          <span className="font-bold text-[#002d6d]">0{currentSlide + 1}</span>
          <span className="text-[#5c6672]">/</span>
          <span className="text-[#5c6672]">0{HERO_SLIDES.length}</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous slide"
            className="w-10 h-10 bg-white border border-[#002d6d]/30 hover:bg-[#002d6d] hover:text-white text-[#002d6d] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next slide"
            className="w-10 h-10 bg-white border border-[#002d6d]/30 hover:bg-[#002d6d] hover:text-white text-[#002d6d] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#d5dfed] z-20" />
    </section>
  );
}
