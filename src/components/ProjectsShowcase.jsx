import React, { useState } from 'react';
import { ArrowUpRight, X, CheckCircle2 } from 'lucide-react';
import { HYDERABAD_PROJECTS } from '../data/content';

export default function ProjectsShowcase({ onOpenConsultation }) {
  const [activeProject, setActiveProject] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  const filterTabs = [
    { id: 'ALL', label: 'All Works' },
    { id: 'MODULAR KITCHEN', label: 'Modular Kitchens' },
    { id: 'TV UNIT & MEDIA WALL', label: 'TV Units' },
    { id: 'WALK-IN WARDROBE', label: 'Wardrobes' }
  ];

  const displayedProjects = selectedFilter === 'ALL'
    ? HYDERABAD_PROJECTS
    : HYDERABAD_PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <section id="projects" className="py-28 md:py-36 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14">
        
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-[10px] uppercase tracking-widest-3xl text-hive-sky font-sans font-medium block mb-3">
            Completed Interior Works in Hyderabad
          </span>
          <h2 className="font-classic text-3xl sm:text-4xl md:text-5xl text-hive-navy font-normal tracking-wide leading-tight">
            Kitchens, TV Units &amp; Wardrobes
          </h2>
          <p className="text-hive-platinum font-sans font-light mt-4 text-base leading-relaxed">
            Explore our custom-crafted modular kitchens, acoustic media walls, and smoked glass wardrobes executed across Jubilee Hills, Banjara Hills, Madhapur, and the Financial District.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto pb-4 mb-16 scrollbar-none border-b border-hive-borderBlue">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-5 py-2.5 text-xs uppercase tracking-widest-xl font-sans transition-all duration-300 whitespace-nowrap cursor-pointer rounded-none ${
                selectedFilter === tab.id
                  ? 'bg-hive-navy text-white shadow-subtle'
                  : 'bg-hive-ice text-hive-platinum hover:text-hive-navy hover:bg-hive-lightBlue/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Editorial Interior Project Cards */}
        <div className="space-y-28">
          {displayedProjects.map((proj, index) => (
            <div
              key={proj.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Interior Image Container */}
              <div
                onClick={() => setActiveProject(proj)}
                className={`group cursor-pointer overflow-hidden bg-hive-ice border border-hive-lightBlue relative shadow-subtle ${
                  index % 2 === 1 ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7'
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover classic-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hive-darkest/70 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-700" />
                </div>

                {/* Interior Category Tag */}
                <div className="absolute top-4 left-4 bg-hive-navy text-white text-[10px] uppercase tracking-widest px-3 py-1 font-sans font-medium">
                  {proj.category}
                </div>
              </div>

              {/* Information */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-span-5 lg:order-1' : 'lg:col-span-5'}`}>
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest-2xl text-hive-platinum font-sans">
                  <span>{proj.area}</span>
                  <span>•</span>
                  <span>{proj.year}</span>
                </div>

                <h3 className="font-classic text-3xl sm:text-4xl text-hive-navy font-normal leading-tight">
                  {proj.title}
                </h3>

                <p className="text-xs font-sans text-hive-sky uppercase tracking-widest-xl font-medium">
                  {proj.type}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 py-2 border-y border-hive-borderBlue/70">
                  {proj.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-sans text-hive-navy/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-hive-sky flex-shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <p className="font-serif italic text-base text-hive-platinum leading-relaxed border-l-2 border-hive-sky pl-4">
                  "{proj.quote}"
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => onOpenConsultation(proj)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest-2xl text-hive-navy hover:text-hive-electric transition-colors py-2 font-sans font-medium cursor-pointer"
                  >
                    <span>Design A Similar {proj.category.split(' ')[0]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-hive-darkest/95 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in">
          <div className="relative max-w-5xl w-full bg-hive-darkest border border-white/20 p-4">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 z-20 text-white hover:text-hive-sky p-2 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between text-white text-xs uppercase tracking-widest font-classic gap-2">
              <span className="text-hive-sky font-semibold">{activeProject.category} — {activeProject.title}</span>
              <span className="text-hive-silver">{activeProject.location}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
