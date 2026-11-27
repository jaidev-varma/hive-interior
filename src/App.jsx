import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import ModularCategories from './components/ModularCategories';
import AboutUsSection from './components/AboutUsSection';
import ClientsAndTestimonials from './components/ClientsAndTestimonials';
import ServicesSection from './components/ServicesSection';
import CuratedCollections from './components/CuratedCollections';
import StudioStandards from './components/StudioStandards';
import MaterialAtelier from './components/MaterialAtelier';
import GallerySection from './components/GallerySection';
import DesignProcess from './components/DesignProcess';
import ExperienceStudios from './components/ExperienceStudios';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [preselectedItem, setPreselectedItem] = useState(null);

  const handleOpenConsultation = (item = null) => {
    setPreselectedItem(item);
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
    setPreselectedItem(null);
  };

  return (
    <div className="min-h-screen bg-white text-[#181818] flex flex-col selection:bg-[#002d6d] selection:text-white">
      {/* Navigation matching hiveinteriors.in */}
      <Navbar
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Slider with exact hiveinteriors.in copy & imagery */}
        <HeroSlider
          onOpenConsultation={() => handleOpenConsultation()}
        />

        {/* Core Categories: Modular Kitchens, Wardrobes, TV Units, Modular Units */}
        <ModularCategories
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Dedicated ABOUT US Bar from hiveinteriors.in/about-us/ */}
        <AboutUsSection
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Clients Logos & Testimonials from hiveinteriors.in/about-us/ */}
        <ClientsAndTestimonials />

        {/* All 8 Services from hiveinteriors.in */}
        <ServicesSection
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Interactive Joinery Explorer */}
        <CuratedCollections
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Factory Precision & Studio Standards */}
        <StudioStandards />

        {/* Blue & White Finishes & Material Library */}
        <MaterialAtelier
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Dedicated GALLERY Bar with ALL imported images from hiveinteriors.in/gallery/ & Studio */}
        <GallerySection />

        {/* 4-Step Design Process */}
        <DesignProcess
          onOpenConsultation={() => handleOpenConsultation()}
        />

        {/* Studio Contact & Experience Center (Prashanth Hills, Khajaguda, Hyderabad) */}
        <ExperienceStudios
          onOpenConsultation={handleOpenConsultation}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Private Studio Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={handleCloseConsultation}
        preselectedItem={preselectedItem}
      />
    </div>
  );
}
