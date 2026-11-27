import React, { useState } from 'react';
import { X, Calculator, Check, Sparkles } from 'lucide-react';

export default function CostEstimatorModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [homeSize, setHomeSize] = useState('3bhk');
  const [selectedModules, setSelectedModules] = useState(['kitchen', 'wardrobes', 'tv']);
  const [finishGrade, setFinishGrade] = useState('pu');
  const [submitted, setSubmitted] = useState(false);
  const [client, setClient] = useState({ name: '', phone: '', locality: 'Jubilee Hills' });

  const homeMultipliers = {
    '2bhk': { label: '2 BHK Residence', base: 5.5 },
    '3bhk': { label: '3 BHK Luxury Flat', base: 8.5 },
    '4bhk': { label: '4 BHK / Penthouse', base: 14.0 },
    'villa': { label: 'Independent Villa', base: 22.0 },
  };

  const moduleWeights = {
    kitchen: { label: 'Modular Kitchen', weight: 0.45 },
    wardrobes: { label: 'Wardrobes & Closets', weight: 0.35 },
    tv: { label: 'TV Unit & Media Wall', weight: 0.15 },
    crockery: { label: 'Crockery / Bar Unit', weight: 0.15 },
    foyer: { label: 'Foyer & Living Joinery', weight: 0.15 },
  };

  const finishTiers = {
    laminate: { label: 'Premium Textured Laminate', mult: 1.0, desc: 'Scratch-resistant European laminates with PVC/PUR edges' },
    acrylic: { label: 'High-Gloss German Acrylic', mult: 1.25, desc: 'Mirror-sheen UV stabilized fronts with Blum soft-close' },
    pu: { label: 'Velvet Matte PU Lacquer', mult: 1.45, desc: 'Anti-fingerprint seamless satin navy & white finish' },
    glass: { label: 'Fluted & Smoked Glass Vitrines', mult: 1.7, desc: 'Anodized aluminum frames, sensor LEDs & stone tops' },
  };

  const toggleModule = (id) => {
    if (selectedModules.includes(id)) {
      if (selectedModules.length > 1) {
        setSelectedModules(selectedModules.filter((m) => m !== id));
      }
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  const base = homeMultipliers[homeSize].base;
  const weightSum = selectedModules.reduce((acc, m) => acc + (moduleWeights[m]?.weight || 0.2), 0);
  const mult = finishTiers[finishGrade].mult;

  const minEst = Math.max(2, Math.round(base * weightSum * mult * 0.9 * 10) / 10);
  const maxEst = Math.max(3, Math.round(base * weightSum * mult * 1.15 * 10) / 10);

  return (
    <div className="fixed inset-0 z-50 bg-hive-darkest/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in overflow-y-auto">
      <div className="bg-white max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-hive-borderBlue shadow-2xl relative text-hive-darkest">
        
        {/* Header */}
        <div className="bg-hive-navy p-6 md:p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-hive-silver hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1.5">
            <Calculator className="w-4 h-4 text-hive-sky" />
            <span className="text-[10px] uppercase tracking-widest-2xl text-hive-sky font-sans">
              Hyderabad Studio Estimator
            </span>
          </div>
          <h3 className="font-classic text-2xl sm:text-3xl text-white font-normal">
            Modular Interior Budget Calculator
          </h3>
          <p className="text-xs font-sans text-hive-silver font-light mt-1">
            Select your home configuration, modular units, and preferred finish to get an instant ballpark estimate.
          </p>
        </div>

        {!submitted ? (
          <div className="p-6 md:p-10 space-y-8">
            
            {/* Step 1 */}
            <div>
              <span className="text-[10px] uppercase tracking-widest-xl text-hive-sky font-sans font-semibold block mb-3">
                01. Home Configuration
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Object.entries(homeMultipliers).map(([id, item]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setHomeSize(id)}
                    className={`p-3.5 border text-left transition-all cursor-pointer ${
                      homeSize === id
                        ? 'border-hive-navy bg-hive-ice text-hive-navy font-medium'
                        : 'border-hive-borderBlue text-hive-platinum hover:border-hive-navy/50'
                    }`}
                  >
                    <p className="text-xs font-sans">{item.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div>
              <span className="text-[10px] uppercase tracking-widest-xl text-hive-sky font-sans font-semibold block mb-3">
                02. Modular Units Required
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.entries(moduleWeights).map(([id, mod]) => {
                  const active = selectedModules.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleModule(id)}
                      className={`p-3.5 border text-left flex items-center justify-between transition-all cursor-pointer ${
                        active
                          ? 'border-hive-navy bg-hive-ice text-hive-navy'
                          : 'border-hive-borderBlue text-hive-platinum'
                      }`}
                    >
                      <span className="text-xs font-sans font-medium">{mod.label}</span>
                      <span className={`w-4 h-4 flex items-center justify-center text-[10px] border ${
                        active ? 'bg-hive-navy border-hive-navy text-white' : 'border-hive-silver'
                      }`}>
                        {active && '✓'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div>
              <span className="text-[10px] uppercase tracking-widest-xl text-hive-sky font-sans font-semibold block mb-3">
                03. Signature Finish Tier
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(finishTiers).map(([id, tier]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFinishGrade(id)}
                    className={`p-4 border text-left transition-all cursor-pointer ${
                      finishGrade === id
                        ? 'border-hive-navy bg-hive-ice'
                        : 'border-hive-borderBlue hover:border-hive-navy/40'
                    }`}
                  >
                    <p className="text-xs font-sans font-semibold text-hive-navy">{tier.label}</p>
                    <p className="text-[11px] font-sans text-hive-platinum mt-1">{tier.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Estimate Result */}
            <div className="bg-hive-navy p-6 md:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-hive-sky block mb-1">
                  Estimated Modular Investment
                </span>
                <p className="font-classic text-3xl sm:text-4xl text-white">
                  ₹{minEst}L – ₹{maxEst}L
                </p>
                <p className="text-[11px] text-hive-silver font-sans mt-1">
                  Includes factory production, Blum/Hettich hardware &amp; 45-day Hyderabad installation.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="px-6 py-3.5 bg-white text-hive-darkest hover:bg-hive-ice text-xs uppercase tracking-widest-xl font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                Get Detailed Quote
              </button>
            </div>

          </div>
        ) : (
          <div className="p-8 md:p-12 max-w-lg mx-auto text-center space-y-5">
            <Sparkles className="w-10 h-10 text-hive-navy mx-auto" />
            <h4 className="font-classic text-2xl text-hive-navy">
              Your Estimate: ₹{minEst}L – ₹{maxEst}L
            </h4>
            <p className="text-xs font-sans text-hive-platinum font-light leading-relaxed">
              Share your contact details to receive a room-by-room quotation and schedule a free measurement visit in Hyderabad.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
              }}
              className="space-y-4 text-left pt-2"
            >
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={client.name}
                onChange={(e) => setClient({ ...client, name: e.target.value })}
                className="w-full px-4 py-3 border border-hive-borderBlue text-xs font-sans focus:border-hive-navy focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp / Phone Number"
                value={client.phone}
                onChange={(e) => setClient({ ...client, phone: e.target.value })}
                className="w-full px-4 py-3 border border-hive-borderBlue text-xs font-sans focus:border-hive-navy focus:outline-none"
              />
              <select
                value={client.locality}
                onChange={(e) => setClient({ ...client, locality: e.target.value })}
                className="w-full px-4 py-3 border border-hive-borderBlue text-xs font-sans focus:border-hive-navy focus:outline-none bg-white"
              >
                <option value="Jubilee Hills">Jubilee Hills, Hyderabad</option>
                <option value="Banjara Hills">Banjara Hills, Hyderabad</option>
                <option value="Financial District">Financial District, Hyderabad</option>
                <option value="Gachibowli / Madhapur">Gachibowli / Madhapur, Hyderabad</option>
                <option value="Kokapet / Gandipet">Kokapet / Gandipet, Hyderabad</option>
              </select>
              <button
                type="submit"
                className="w-full py-3.5 bg-hive-navy text-white hover:bg-hive-darkest text-xs uppercase tracking-widest-xl font-medium cursor-pointer"
              >
                Request Itemized Quote
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
