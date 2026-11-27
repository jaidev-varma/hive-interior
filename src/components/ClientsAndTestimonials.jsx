import React from 'react';
import { ABOUT_US_DATA } from '../data/content';

export default function ClientsAndTestimonials() {
  const { clients, testimonials } = ABOUT_US_DATA;

  return (
    <>
      {/* CONFIDING US — Our Respectable Clients (exact match to hiveinteriors.in/about-us/) */}
      <section className="py-24 md:py-28 bg-white border-b border-hive-borderBlue relative overflow-hidden">
        {/* Exact transparent parallax background from hiveinteriors.in */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
          style={{ backgroundImage: `url('${clients.bgImage}')` }}
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 relative z-10">
          <div className="max-w-xl mb-14">
            <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-2">
              {clients.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#181818] leading-tight mb-4">
              {clients.title}
            </h2>
            <div className="w-12 h-[2px] bg-[#002d6d] mb-5" />
            <p className="text-base font-sans text-[#5c6672] leading-relaxed">
              {clients.subtitle}
            </p>
          </div>

          {/* 8 Client Logos Grid (4 x 2) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8">
            {clients.logos.map((logo) => (
              <div
                key={logo.name}
                className="group bg-white/90 border border-hive-borderBlue hover:border-[#002d6d] p-6 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-subtle"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  title={logo.name}
                  className="max-h-20 w-auto object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HAPPY CLIENTS — Others about our work (exact match to hiveinteriors.in/about-us/) */}
      <section className="py-24 md:py-28 bg-[#f4f7fb] border-b border-hive-borderBlue relative overflow-hidden">
        {/* Exact transparent testimonial background from hiveinteriors.in */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
          style={{ backgroundImage: `url('${testimonials.bgImage}')` }}
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading */}
            <div className="lg:col-span-6">
              <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-2">
                {testimonials.eyebrow}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#181818] leading-tight mb-4">
                {testimonials.title}
              </h2>
              <div className="w-12 h-[2px] bg-[#002d6d] mb-5" />
              <p className="text-base font-sans text-[#5c6672] leading-relaxed">
                {testimonials.subtitle}
              </p>
            </div>

            {/* Right Column: Client Avatar & Quote */}
            <div className="lg:col-span-6 bg-white/95 border border-hive-borderBlue p-8 md:p-12 shadow-subtle text-center">
              <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-6 border-2 border-[#002d6d]/20 shadow-sm">
                <img
                  src={testimonials.clientImage}
                  alt={testimonials.author}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <blockquote className="font-heading text-lg sm:text-xl text-[#181818] italic leading-relaxed mb-4">
                &ldquo;{testimonials.quote}&rdquo;
              </blockquote>

              <p className="font-heading text-xs uppercase tracking-widest font-bold text-[#002d6d]">
                {testimonials.author}
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
