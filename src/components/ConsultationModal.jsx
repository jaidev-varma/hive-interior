import React, { useState } from 'react';
import { X, Check, MessageSquare, Mail } from 'lucide-react';
import { BRAND } from '../data/content';

export default function ConsultationModal({ isOpen, onClose, preselectedItem }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    siteLocation: '',
    space: preselectedItem?.category || preselectedItem?.title || '',
    notes: preselectedItem?.type ? `Regarding: ${preselectedItem.type}` : '',
  });

  const [submitted, setSubmitted] = useState(false);

  const buildLeadText = () => {
    return [
      `New Studio Appointment Request - Hive Interiors`,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Site Location: ${formData.siteLocation}`,
      `Space to Design: ${formData.space || 'Not specified'}`,
      `Message: ${formData.notes || 'None'}`,
    ].join('\n');
  };

  const whatsappUrl = `https://wa.me/${BRAND.mobile.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(buildLeadText())}`;
  const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(`New Consultation Request from ${formData.name}`)}&body=${encodeURIComponent(buildLeadText())}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('hive_appointments') || '[]');
      existing.push({ ...formData, createdAt: new Date().toISOString() });
      localStorage.setItem('hive_appointments', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#001638]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in overflow-y-auto">
      <div className="bg-white max-w-xl w-full p-8 md:p-12 relative border border-hive-borderBlue shadow-2xl text-[#181818]">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#5c6672] hover:text-[#002d6d] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-8">
              <span className="text-xs uppercase tracking-widest-2xl text-[#002d6d] font-heading font-bold block mb-2">
                Studio Consultation
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl text-[#181818] font-bold">
                Book a Private Design Session
              </h3>
              <p className="text-sm font-sans text-[#5c6672] mt-2 leading-relaxed">
                Meet our interior designers at our studio or share your site details for modular kitchens, TV units, wardrobes, and complete interiors.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-[11px] uppercase tracking-widest text-[#5c6672] block mb-1 font-heading font-semibold">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border border-hive-borderBlue rounded-none text-sm font-sans focus:border-[#002d6d] focus:outline-none"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-[#5c6672] block mb-1 font-heading font-semibold">
                    Contact Number (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 91234 56789"
                    className="w-full px-4 py-3 border border-hive-borderBlue rounded-none text-sm font-sans focus:border-[#002d6d] focus:outline-none"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-[#5c6672] block mb-1 font-heading font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-hive-borderBlue rounded-none text-sm font-sans focus:border-[#002d6d] focus:outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-[#5c6672] block mb-1 font-heading font-semibold">
                    Site Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your site location"
                    className="w-full px-4 py-3 border border-hive-borderBlue rounded-none text-sm font-sans focus:border-[#002d6d] focus:outline-none"
                    value={formData.siteLocation}
                    onChange={(e) => setFormData({ ...formData, siteLocation: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-[#5c6672] block mb-1 font-heading font-semibold">
                    Primary Space to Design
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Modular Kitchen, TV Unit, Wardrobe"
                    className="w-full px-4 py-3 border border-hive-borderBlue rounded-none text-sm font-sans focus:border-[#002d6d] focus:outline-none"
                    value={formData.space}
                    onChange={(e) => setFormData({ ...formData, space: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-widest text-[#5c6672] block mb-1 font-heading font-semibold">
                  Your Message / Requirements
                </label>
                <textarea
                  rows="3"
                  placeholder="Type your message, requirements, or space dimensions..."
                  className="w-full px-4 py-3 border border-hive-borderBlue rounded-none text-sm font-sans focus:border-[#002d6d] focus:outline-none resize-none"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#002d6d] text-white hover:bg-[#181818] text-xs uppercase tracking-widest-xl font-heading font-bold transition-colors cursor-pointer"
              >
                Confirm Studio Appointment
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-5">
            <div className="w-12 h-12 rounded-full border border-[#002d6d] text-[#002d6d] flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-heading text-2xl font-bold text-[#181818]">Studio Appointment Confirmed</h4>
            <p className="text-sm font-sans text-[#5c6672] leading-relaxed max-w-sm mx-auto">
              Thank you, {formData.name}. Send your submitted details directly to our studio on WhatsApp or Email for instant confirmation:
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#25D366] hover:bg-[#1da851] text-white text-xs uppercase tracking-widest font-heading font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </a>

              <a
                href={mailtoUrl}
                className="px-5 py-3 bg-[#002d6d] hover:bg-[#181818] text-white text-xs uppercase tracking-widest font-heading font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email</span>
              </a>
            </div>

            <p className="text-xs text-[#5c6672] font-sans pt-2">
              {BRAND.address}
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2 border border-hive-borderBlue text-[#181818] hover:border-[#002d6d] text-xs uppercase tracking-widest font-heading font-semibold cursor-pointer"
            >
              Return to Gallery
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
