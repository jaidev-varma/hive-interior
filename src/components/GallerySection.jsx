import React, { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/content';

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const categories = ['All', 'Modular Kitchens', 'TV Units', 'Wardrobes', 'Modular Units', 'Studio'];

  const filteredImages = selectedCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white border-t border-hive-borderBlue relative overflow-hidden">
      {/* Subtle Transparent Background Image from hiveinteriors.in */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: "url('https://hiveinteriors.in/wp-content/uploads/2016/07/bg-heading-04.jpg')" }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-2">
              GALLERY
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#181818] leading-tight">
              Let&apos;s Design Together
            </h2>
            <p className="text-base font-sans text-[#5c6672] mt-3 leading-relaxed">
              Explore our complete collection of modular kitchens, wardrobes, TV units, and custom interiors crafted by Hive Interiors.
            </p>
          </div>
          <span className="text-xs font-heading font-semibold uppercase tracking-widest text-[#002d6d]">
            {filteredImages.length} Curated Works
          </span>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-12 border-b border-hive-borderBlue scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 text-xs uppercase tracking-widest font-heading font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#002d6d] text-white shadow-subtle'
                  : 'bg-white text-[#5c6672] hover:text-[#002d6d] border border-hive-borderBlue'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 4-Column Masonry/Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredImages.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImg(item)}
              className="group relative aspect-[4/3] overflow-hidden bg-[#002d6d] border border-hive-borderBlue cursor-pointer shadow-sm hover:shadow-luxury transition-all duration-500"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover classic-zoom"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#002d6d]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="flex justify-end">
                  <span className="w-8 h-8 bg-white text-[#002d6d] flex items-center justify-center">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
                <div className="text-white">
                  <span className="text-[10px] uppercase tracking-widest text-white/80 font-sans block">
                    {item.category}
                  </span>
                  <p className="font-heading text-sm font-semibold mt-0.5">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-[#001638]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#181818] border border-white/20 p-3 sm:p-4"
          >
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-5 right-5 z-20 w-9 h-9 bg-[#002d6d] text-white flex items-center justify-center hover:bg-white hover:text-[#002d6d] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[80vh] overflow-hidden flex items-center justify-center bg-black">
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="max-h-[80vh] w-auto object-contain"
              />
            </div>
            <div className="pt-3 flex items-center justify-between text-white text-xs font-heading uppercase tracking-widest">
              <span>{lightboxImg.title}</span>
              <span className="text-hive-silver">{lightboxImg.category}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
