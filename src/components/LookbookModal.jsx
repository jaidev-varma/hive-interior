import React, { useState } from 'react';
import { X, BookOpen, Download, Sparkles, Check, FileText } from 'lucide-react';

export default function LookbookModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [downloaded, setDownloaded] = useState(false);
  const [email, setEmail] = useState('');

  const handleDownload = (e) => {
    e.preventDefault();
    setDownloaded(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-hive-darkest/92 backdrop-blur-2xl flex items-center justify-center p-4 md:p-6 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-sm max-w-xl w-full shadow-2xl relative border border-hive-lightBlue text-hive-deep overflow-hidden">
        
        {/* Cover Preview Header */}
        <div className="bg-hive-navy p-8 text-white relative text-center">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-full bg-hive-midnight hover:bg-hive-darkest text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-full bg-hive-midnight/70 border border-hive-sky/40 flex items-center justify-center mx-auto mb-3">
            <BookOpen className="w-7 h-7 text-hive-sky" />
          </div>

          <span className="text-[10px] uppercase tracking-widest-2xl text-hive-sky font-semibold block mb-1">
            2026 Architectural Catalog
          </span>
          <h3 className="font-serif text-3xl text-white">
            Volume IX: Haute Living
          </h3>
          <p className="text-xs text-hive-platinum font-light mt-2 max-w-md mx-auto">
            180 pages of private residence photography, German engineering joinery cross-sections, and the curated blue &amp; white material atlas.
          </p>
        </div>

        {!downloaded ? (
          <form onSubmit={handleDownload} className="p-8 space-y-5">
            <div className="space-y-2 text-xs text-hive-deep/80 border-b border-hive-lightBlue pb-4">
              <p className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-hive-sapphire" />
                <span>Full specifications of 14 German Modular Kitchen Collections</span>
              </p>
              <p className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-hive-sapphire" />
                <span>Sensory Walk-In Vitrine technical dimensions and lighting guides</span>
              </p>
              <p className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-hive-sapphire" />
                <span>Stone &amp; Velvet Matte Lacquer swatch pairings</span>
              </p>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-hive-platinum font-medium block mb-1.5">
                Your Email Address for Instant Access
              </label>
              <input
                type="email"
                required
                placeholder="name@residence.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-hive-lightBlue rounded-sm text-sm focus:border-hive-sapphire focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-hive-navy hover:bg-hive-sapphire text-white text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-luxury"
            >
              <Download className="w-4 h-4 text-hive-sky" />
              <span>Download Digital Edition (PDF 48MB)</span>
            </button>

            <p className="text-[10px] text-center text-hive-platinum">
              Immediate access link will be generated. No spam, ever.
            </p>
          </form>
        ) : (
          <div className="p-8 text-center space-y-5">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl text-hive-navy">Your Digital Catalog is Ready</h4>
            <p className="text-xs text-hive-deep/75">
              A high-resolution download copy has been dispatched to <strong>{email}</strong>.
            </p>
            <div className="p-4 bg-hive-ice rounded text-xs text-hive-sapphire font-mono">
              Volume-IX-Haute-Living-Hive-Interiors.pdf (48.4 MB)
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-hive-navy text-white text-xs uppercase tracking-widest rounded-sm"
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

