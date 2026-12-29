'use client';

import React, { useState, useMemo } from 'react';
import { ReconstitutionInputs } from '@/lib/types';
import { FlaskConical } from 'lucide-react';

export default function PeptideCalculator() {
  const [inputs, setInputs] = useState<ReconstitutionInputs>({
    peptideAmountMg: 5,
    waterVolumeMl: 2,
    syringeSizeU: 100,
    desiredDoseMcg: 250,
  });

  const results = useMemo(() => {
    const totalMcg = inputs.peptideAmountMg * 1000;
    const mcgPerMl = totalMcg / inputs.waterVolumeMl;
    const mcgPerUnit = mcgPerMl * (1 / 100);
    const unitsForDesiredDose = inputs.desiredDoseMcg / mcgPerUnit;
    const ticksCount = unitsForDesiredDose;

    return {
      totalMcg,
      mcgPerUnit,
      unitsForDesiredDose: parseFloat(unitsForDesiredDose.toFixed(2)),
      ticksCount: parseFloat(ticksCount.toFixed(1)),
      mcgPerMl,
    };
  }, [inputs]);

  const handlePresetSelect = (mg: number) => {
    setInputs((prev) => ({ ...prev, peptideAmountMg: mg }));
  };

  const handleSliderChange = (key: keyof ReconstitutionInputs, val: number) => {
    setInputs((prev) => {
      const next = { ...prev, [key]: val };
      if (key === 'peptideAmountMg' && prev.desiredDoseMcg > val * 1000) {
        next.desiredDoseMcg = val * 1000;
      }
      return next;
    });
  };

  const plungerPercent = Math.min(100, Math.max(0, (results.unitsForDesiredDose / inputs.syringeSizeU) * 100));

  return (
    <div className="bg-bone/20 py-8 sm:py-12 border-b hairline">
      <div className="container-edge max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt bg-ice px-3 py-1 rounded-full">
            Lab Utilities
          </span>
          <h1 className="font-bold text-ink tracking-tight mt-3 text-3xl sm:text-4xl">
            Peptide Reconstitution Calculator
          </h1>
          <p className="mt-2 text-sm text-graphite/80">
            Determine exact syringe volume pulls for your in-vitro laboratory research assays based on vial quantity and volume.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-paper border hairline rounded-2xl p-5 sm:p-6 shadow-sm">
            <h2 className="font-semibold text-ink text-lg mb-5 flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-cobalt" />
              Configure Reconstitution Parameters
            </h2>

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
              <div className="flex gap-2 mb-3 flex-wrap">
                {[2, 5, 10, 20, 40, 50].map((mg) => (
                  <button
                    key={mg}
                    type="button"
                    onClick={() => handlePresetSelect(mg)}
                    className={`flex-1 min-w-[54px] text-xs py-1.5 font-semibold rounded-lg border transition-all cursor-pointer ${
                      inputs.peptideAmountMg === mg
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-paper text-graphite/80 hover:bg-bone/40'
                    }`}
                  >
                    {mg}mg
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
              <div className="flex gap-2 mb-3 flex-wrap">
                {[1, 2, 2.5, 3, 5, 10].map((ml) => (
                  <button
                    key={ml}
                    type="button"
                    onClick={() => handleSliderChange('waterVolumeMl', ml)}
                    className={`flex-1 min-w-[48px] text-xs py-1.5 font-semibold rounded-lg border transition-all cursor-pointer ${
                      inputs.waterVolumeMl === ml
                        ? 'bg-teal-600 text-white border-teal-600'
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
                {[30, 50, 100].map((units) => (
                  <button
                    key={units}
                    type="button"
                    onClick={() => handleSliderChange('syringeSizeU', units)}
                    className={`flex-1 text-xs py-1.5 font-semibold rounded-lg border transition-all cursor-pointer ${
                      inputs.syringeSizeU === units
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-paper text-graphite/80 hover:bg-bone/40'
                    }`}
                  >
                    {units} Units ({units === 100 ? '1mL' : units === 50 ? '0.5mL' : '0.3mL'})
                  </button>
                ))}
              </div>
            </div>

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
                {[100, 250, 500, 1000, 2500, 5000].map((dose) => (
                  <button
                    key={dose}
                    type="button"
                    disabled={dose > results.totalMcg}
                    onClick={() => handleSliderChange('desiredDoseMcg', dose)}
                    className={`text-[11px] px-2.5 py-1 font-medium rounded border transition-all cursor-pointer ${
                      inputs.desiredDoseMcg === dose
                        ? 'bg-teal-600 text-white border-teal-600'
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

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#0B2538] text-[#D1D1D1] rounded-2xl p-6 shadow-lg border border-teal-500/20 relative overflow-hidden">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-300 font-semibold mb-1">
                Calculation Output
              </h3>
              <p className="text-sm text-white/75 leading-relaxed mb-6">
                To measure a <span className="text-white font-semibold">{inputs.desiredDoseMcg} mcg</span> aliquot:
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/[0.06] p-3 rounded-xl border border-white/10">
                  <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wider block">
                    Pull Syringe To
                  </span>
                  <span className="text-3xl font-serif font-light text-white mt-1 block">
                    {results.unitsForDesiredDose}
                  </span>
                  <span className="text-[11px] text-teal-300 font-semibold mt-0.5 block">
                    units (ticks)
                  </span>
                </div>

                <div className="bg-white/[0.06] p-3 rounded-xl border border-white/10">
                  <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wider block">
                    Total in Vial
                  </span>
                  <span className="text-2xl font-serif font-light text-white mt-2 block">
                    {inputs.peptideAmountMg} mg
                  </span>
                  <span className="text-[10px] text-slate-300 block mt-0.5">
                    {results.totalMcg.toLocaleString()} mcg
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Vial Concentration:</span>
                  <span className="font-mono font-semibold text-white">
                    {(results.mcgPerMl / 1000).toFixed(1)} mg/mL
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Concentration per Unit:</span>
                  <span className="font-mono font-semibold text-white">
                    {results.mcgPerUnit.toFixed(1)} mcg / unit
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Total Vial Volume:</span>
                  <span className="font-mono font-semibold text-white">{inputs.waterVolumeMl} mL</span>
                </div>
              </div>
            </div>

            <div className="bg-[#0B2538] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
              <span className="text-xs font-semibold text-teal-200 uppercase tracking-wider block mb-4">
                Interactive Syringe Preview
              </span>

              <div className="relative py-4 flex flex-col items-center">
                <div className="w-[1.5px] h-12 bg-white/30 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/40" />
                </div>
                <div className="w-4 h-3 bg-white/15 border border-white/25 rounded-t-sm" />

                <div className="w-14 h-48 border-2 border-white/25 bg-black/40 rounded-b-md relative overflow-hidden flex items-end">
                  <div
                    className="w-full bg-teal-400/35 border-t border-teal-300 transition-all duration-300 absolute left-0"
                    style={{ height: `${plungerPercent}%`, bottom: 0 }}
                  />
                  <div
                    className="w-full h-3 bg-neutral-900 transition-all duration-300 absolute left-0 z-10"
                    style={{ bottom: `calc(${plungerPercent}% - 3px)` }}
                  />
                  <div
                    className="w-2 bg-white/15 border-x border-white/25 transition-all duration-300 absolute left-1/2 -translate-x-1/2"
                    style={{
                      height: `calc(100% - ${plungerPercent}%)`,
                      bottom: `calc(${plungerPercent}% - 100%)`,
                    }}
                  />
                  <div className="absolute inset-y-0 right-1 flex flex-col justify-between text-[7px] font-mono text-white/40 py-1 pointer-events-none select-none z-20">
                    <span>{inputs.syringeSizeU}</span>
                    <span>{inputs.syringeSizeU * 0.8}</span>
                    <span>{inputs.syringeSizeU * 0.6}</span>
                    <span>{inputs.syringeSizeU * 0.4}</span>
                    <span>{inputs.syringeSizeU * 0.2}</span>
                    <span>0</span>
                  </div>
                  {results.unitsForDesiredDose <= inputs.syringeSizeU && (
                    <div
                      className="absolute left-1 border-t-2 border-teal-300 font-mono text-[9px] font-bold text-teal-200 bg-black/90 px-1 rounded shadow-sm z-20 transition-all duration-300 flex items-center gap-1"
                      style={{ bottom: `calc(${plungerPercent}% - 5px)` }}
                    >
                      <span>Pull to {results.unitsForDesiredDose}</span>
                    </div>
                  )}
                </div>

                <div className="w-10 h-2 bg-white/25 rounded-sm mt-3" />
              </div>

              <div className="bg-white/10 border border-white/15 rounded-xl p-3 text-[11px] text-slate-200 mt-4 leading-relaxed">
                <span className="font-semibold text-white uppercase tracking-wider block mb-1">
                  Assumptions &amp; Notes:
                </span>
                • Based on U-100 syringe specification (1 mL = 100 units).<br />
                • Maintain sterile laboratory technique throughout reconstitution.<br />
                • Research peptides are strictly for in-vitro laboratory study only.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
