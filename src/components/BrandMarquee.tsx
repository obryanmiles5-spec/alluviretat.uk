import React from 'react';

const brands = [
  "Optima Labs", "Nexus Bio", "Synthetix", "Apex Peptides", 
  "Helix Research", "Quantum Bio", "Novitas", "Synergy Health",
  "BioCore", "Precision Peptide", "Zenith Labs", "Vanguard Bio"
];

export default function BrandMarquee() {
  return (
    <div className="w-full overflow-hidden bg-white py-12 border-b border-slate-200 flex flex-col items-center">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8 text-center px-4">
        Trusted by Top Research Clinics & Independent Labs
      </p>
      
      <div className="relative flex w-full max-w-[100vw] overflow-hidden group">
        <div className="flex w-max animate-marquee space-x-12 px-6 items-center">
          {/* Double array for seamless looping */}
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div 
              key={i} 
              className="flex items-center justify-center text-slate-300 font-sans font-black text-2xl tracking-tighter hover:text-teal-600 transition-colors duration-300 cursor-default grayscale opacity-60 hover:grayscale-0 hover:opacity-100"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
