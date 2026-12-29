import React, { useState, useMemo } from 'react';
import { ReconstitutionInputs } from '../types';
import { HelpCircle, ChevronRight, Activity, FlaskConical, Droplet } from 'lucide-react';

export default function PeptideCalculator() {
  const [inputs, setInputs] = useState<ReconstitutionInputs>({
    peptideAmountMg: 5,
    waterVolumeMl: 2,
    syringeSizeU: 100, // 100 units = 1 mL
    desiredDoseMcg: 250,
  });

  const [presetPeptide, setPresetPeptide] = useState<number>(5);

  const results = useMemo(() => {
    const totalMcg = inputs.peptideAmountMg * 1000;
    // Concentration: mcg of peptide per mL of liquid
    const mcgPerMl = totalMcg / inputs.waterVolumeMl;
    // Standard insulin syringe conversion: 
    // 100 units = 1.0 mL. Therefore, 1 unit = 0.01 mL.
    // Total units in the syringe
    const mcgPerUnit = (mcgPerMl * (1 / 100)); // 1 unit is 0.01 mL

    const unitsForDesiredDose = inputs.desiredDoseMcg / mcgPerUnit;
    
    // Ticks calculation based on standard syringe increments (usually 1 tick = 1 unit, or 1 tick = 2 units)
    const tickValue = inputs.syringeSizeU === 30 ? 1 : (inputs.syringeSizeU === 50 ? 1 : 1);
    const ticksCount = unitsForDesiredDose / tickValue;

    return {
      totalMcg,
      mcgPerUnit,
      unitsForDesiredDose: parseFloat(unitsForDesiredDose.toFixed(2)),
      ticksCount: parseFloat(ticksCount.toFixed(1)),
      mcgPerMl
    };
  }, [inputs]);

  const handlePresetSelect = (mg: number) => {
    setPresetPeptide(mg);
    setInputs(prev => ({ ...prev, peptideAmountMg: mg }));
  };

  const handleSliderChange = (key: keyof ReconstitutionInputs, val: number) => {
    setInputs(prev => {
      const next = { ...prev, [key]: val };
      // Bound desired dose to never exceed total peptide amount
      if (key === 'peptideAmountMg' && prev.desiredDoseMcg > val * 1000) {
        next.desiredDoseMcg = val * 1000;
      }
      return next;
    });
  };

  // Rendering the syringe plunger visual dynamically
  const plungerPercent = Math.min(100, Math.max(0, (results.unitsForDesiredDose / inputs.syringeSizeU) * 100));

  return (
    <div className="bg-bone/20 py-8 sm:py-12 border-b hairline">
      <div className="container-edge max-w-5xl">
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt bg-ice px-3 py-1 rounded-full">Lab Utilities</span>
          <h2 className="font-bold text-ink tracking-tight mt-3 text-3xl sm:text-4xl">Peptide Reconstitution Calculator</h2>
          <p className="mt-2 text-sm text-graphite/80">
            Determine exact syringe volume pulls for your in-vitro laboratory research assays based on vial quantity and volume.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs Section */}
          <div className="lg:col-span-7 bg-paper border hairline rounded-2xl p-5 sm:p-6 shadow-sm">
            <h3 className="font-semibold text-ink text-lg mb-5 flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-cobalt" />
              Configure Reconstitution Parameters
            </h3>

            {/* Peptide Amount */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-graphite/80 uppercase tracking-wider flex items-center gap-1">
                  Vial Peptide Quantity
                  <span className="text-[10px] text-graphite/40 lowercase font-normal">(mg)</span>
                </label>
                <span className="font-mono font-bold text-ink text-sm bg-bone/40 px-2 py-0.5 rounded border">
                  {inputs.peptideAmountMg} mg ({results.totalMcg.toLocaleString()} mcg)
                </span>
              </div>
              <div className="flex gap-2 mb-3">
                {[2, 5, 10, 20, 50, 500].map(mg => (
                  <button
                    key={mg}
                    onClick={() => handlePresetSelect(mg)}
                    className={`flex-1 text-xs py-1.5 font-semibold rounded-lg border transition-all ${
                      inputs.peptideAmountMg === mg
                        ? 'bg-cobalt text-white border-cobalt'
                        : 'bg-paper text-graphite/80 hover:bg-bone/40'
                    }`}
                  >
                    {mg === 500 ? '500mg (NAD)' : `${mg}mg`}
                  </button>
                ))}
              </div>
              <input
                type="range"
                min="0.5"
                max="100"
                step="0.5"
                value={inputs.peptideAmountMg}
                onChange={(e) => handleSliderChange('peptideAmountMg', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-bone rounded-lg appearance-none cursor-pointer accent-cobalt"
              />
            </div>

            {/* Bacteriostatic Water Volume */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-graphite/80 uppercase tracking-wider flex items-center gap-1">
                  Volume of Diluent Added
                  <span className="text-[10px] text-graphite/40 lowercase font-normal">(mL)</span>
                </label>
                <span className="font-mono font-bold text-ink text-sm bg-bone/40 px-2 py-0.5 rounded border">
                  {inputs.waterVolumeMl} mL
                </span>
              </div>
              <div className="flex gap-2 mb-3">
                {[1, 2, 2.5, 3, 5, 10].map(ml => (
                  <button
                    key={ml}
                    onClick={() => handleSliderChange('waterVolumeMl', ml)}
                    className={`flex-1 text-xs py-1.5 font-semibold rounded-lg border transition-all ${
                      inputs.waterVolumeMl === ml
                        ? 'bg-cobalt text-white border-cobalt'
                        : 'bg-paper text-graphite/80 hover:bg-bone/40'
                    }`}
                  >
                    {ml} mL
                  </button>
                ))}
              </div>
              <input
                type="range"
                min="0.5"
                max="20"
                step="0.1"
                value={inputs.waterVolumeMl}
                onChange={(e) => handleSliderChange('waterVolumeMl', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-bone rounded-lg appearance-none cursor-pointer accent-cobalt"
              />
            </div>

            {/* Syringe Size */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-graphite/80 uppercase tracking-wider">
                  Syringe Volume Size
                </label>
                <span className="font-mono font-bold text-ink text-sm bg-bone/40 px-2 py-0.5 rounded border">
                  {inputs.syringeSizeU} Units ({inputs.syringeSizeU === 100 ? '1.0mL' : inputs.syringeSizeU === 50 ? '0.5mL' : '0.3mL'})
                </span>
              </div>
              <div className="flex gap-2 mb-3">
                {[30, 50, 100].map(units => (
                  <button
                    key={units}
                    onClick={() => handleSliderChange('syringeSizeU', units)}
                    className={`flex-1 text-xs py-1.5 font-semibold rounded-lg border transition-all ${
                      inputs.syringeSizeU === units
                        ? 'bg-cobalt text-white border-cobalt'
                        : 'bg-paper text-graphite/80 hover:bg-bone/40'
                    }`}
                  >
                    {units} Units ({units === 100 ? '1mL' : units === 50 ? '0.5mL' : '0.3mL'})
                  </button>
                ))}
              </div>
            </div>

            {/* Desired Dose */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-graphite/80 uppercase tracking-wider flex items-center gap-1">
                  Desired Research Dose
                  <span className="text-[10px] text-graphite/40 lowercase font-normal">(mcg)</span>
                </label>
                <span className="font-mono font-bold text-ink text-sm bg-bone/40 px-2 py-0.5 rounded border">
                  {inputs.desiredDoseMcg} mcg
                </span>
              </div>
              <input
                type="range"
                min="10"
                max={Math.min(25000, results.totalMcg)}
                step={inputs.desiredDoseMcg > 1000 ? 50 : 10}
                value={inputs.desiredDoseMcg}
                onChange={(e) => handleSliderChange('desiredDoseMcg', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-bone rounded-lg appearance-none cursor-pointer accent-cobalt"
              />
              <div className="flex gap-1.5 mt-3 flex-wrap">
                {[100, 250, 500, 1000, 2500, 5000].map(dose => (
                  <button
                    key={dose}
                    disabled={dose > results.totalMcg}
                    onClick={() => handleSliderChange('desiredDoseMcg', dose)}
                    className={`text-[11px] px-2.5 py-1 font-medium rounded border transition-all ${
                      inputs.desiredDoseMcg === dose
                        ? 'bg-ink text-white border-ink'
                        : dose > results.totalMcg
                        ? 'opacity-40 cursor-not-allowed bg-bone/20 text-graphite/30'
                        : 'bg-bone/10 text-graphite hover:bg-bone/35'
                    }`}
                  >
                    {dose >= 1000 ? `${dose / 1000}mg` : `${dose}mcg`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#0c0c0c] text-[#D1D1D1] rounded-2xl p-6 shadow-lg border border-[#A68B67]/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#A68B67]/5 rounded-full blur-3xl pointer-events-none" />
              
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A68B67] font-semibold mb-1">
                Calculation Output
              </h4>
              <p className="text-sm text-white/60 leading-relaxed mb-6">
                To administer a <span className="text-white font-semibold">{inputs.desiredDoseMcg} mcg</span> dose:
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider block">
                    Pull Syringe To
                  </span>
                  <span className="text-3xl font-serif font-light text-white mt-1 block">
                    {results.unitsForDesiredDose}
                  </span>
                  <span className="text-[11px] text-[#A68B67] font-semibold mt-0.5 block">
                    units (ticks)
                  </span>
                </div>

                <div className="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider block">
                    Total in Vial
                  </span>
                  <span className="text-2xl font-serif font-light text-white mt-2 block">
                    {inputs.peptideAmountMg} mg
                  </span>
                  <span className="text-[10px] text-white/40 block mt-0.5">
                    {results.totalMcg.toLocaleString()} mcg
                  </span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Vial Concentration:</span>
                  <span className="font-mono font-semibold text-white">{(results.mcgPerMl / 1000).toFixed(1)} mg/mL</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Concentration per Unit:</span>
                  <span className="font-mono font-semibold text-white">{results.mcgPerUnit.toFixed(1)} mcg / unit</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Total Vial Volume:</span>
                  <span className="font-mono font-semibold text-white">{inputs.waterVolumeMl} mL</span>
                </div>
              </div>
            </div>

            {/* Visual Syringe Plunger */}
            <div className="bg-[#0c0c0c] border border-white/5 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
              <span className="text-xs font-semibold text-white/60 uppercase tracking-wider block mb-4">
                Interactive Syringe Preview
              </span>

              {/* Draw Syringe */}
              <div className="relative py-4 flex flex-col items-center">
                {/* Needle */}
                <div className="w-[1.5px] h-12 bg-white/20 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/30" />
                </div>
                
                {/* Syringe Hub/Cap */}
                <div className="w-4 h-3 bg-white/10 border border-white/20 rounded-t-sm" />

                {/* Syringe Barrel */}
                <div className="w-14 h-48 border-2 border-white/20 bg-black/40 rounded-b-md relative overflow-hidden flex items-end">
                  {/* Water liquid representation */}
                  <div 
                    className="w-full bg-[#A68B67]/25 border-t border-[#A68B67]/60 transition-all duration-300 absolute left-0"
                    style={{ 
                      height: `${plungerPercent}%`, 
                      bottom: 0 
                    }}
                  />

                  {/* Plunger Stopper (Black rubber tip) */}
                  <div 
                    className="w-full h-3 bg-neutral-900 transition-all duration-300 absolute left-0 z-10"
                    style={{ 
                      bottom: `calc(${plungerPercent}% - 3px)` 
                    }}
                  />

                  {/* Plunger Metal rod */}
                  <div 
                    className="w-2 bg-white/10 border-x border-white/20 transition-all duration-300 absolute left-1/2 -translate-x-1/2"
                    style={{ 
                      height: `calc(100% - ${plungerPercent}%)`,
                      bottom: `calc(${plungerPercent}% - 100%)`
                    }}
                  />

                  {/* Ticks markings */}
                  <div className="absolute inset-y-0 right-1 flex flex-col justify-between text-[7px] font-mono text-white/20 py-1 pointer-events-none select-none z-20">
                    <span>{inputs.syringeSizeU}</span>
                    <span>{inputs.syringeSizeU * 0.8}</span>
                    <span>{inputs.syringeSizeU * 0.6}</span>
                    <span>{inputs.syringeSizeU * 0.4}</span>
                    <span>{inputs.syringeSizeU * 0.2}</span>
                    <span>0</span>
                  </div>

                  {/* Desired pull line label */}
                  {results.unitsForDesiredDose <= inputs.syringeSizeU && (
                    <div 
                      className="absolute left-1 border-t-2 border-[#A68B67] font-mono text-[9px] font-bold text-[#A68B67] bg-black/90 px-1 rounded shadow-sm z-20 transition-all duration-300 flex items-center gap-1"
                      style={{ 
                        bottom: `calc(${plungerPercent}% - 5px)` 
                      }}
                    >
                      <span>Pull to {results.unitsForDesiredDose}</span>
                    </div>
                  )}
                </div>

                {/* Plunger handle base */}
                <div className="w-10 h-2 bg-white/20 rounded-sm mt-3" />
              </div>

              {/* Warning/Guideline */}
              <div className="bg-bone/45 border hairline rounded-xl p-3 text-[11px] text-graphite/70 mt-4 leading-relaxed">
                <span className="font-semibold text-ink uppercase tracking-wider block mb-1">Assumptions &amp; Notes:</span>
                • Based on U-100 syringe specification (1 mL = 100 units). If using U-40 syringes, adjust accordingly.<br />
                • Syringes should be handled carefully. Keep environment clean &amp; sterile.<br />
                • Research peptides are for laboratory study only.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
