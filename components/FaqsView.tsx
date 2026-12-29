'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/lib/data';

export default function FaqsView() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);

  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-[600px] border-b border-slate-200">
      <div className="container-edge max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
            FAQ &amp; Help Desk
          </span>
          <h1 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-5">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl mx-auto font-medium leading-relaxed">
            Find fast explanations regarding our laboratory shipping parameters, pro-forma invoicing, net-30 accounts, and purity compliance guidelines.
          </p>
        </div>

        <div className="space-y-3 max-w-3xl mx-auto text-center">
          {FAQS.map((faq, index) => {
            const isOpen = openFAQIndex === index;
            return (
              <div
                key={index}
                className="border border-slate-200 bg-white rounded-2xl overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFAQIndex(isOpen ? null : index)}
                  className="relative w-full flex items-center justify-center text-center px-12 py-5 focus:outline-none cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-extrabold text-slate-900 hover:text-teal-600 transition-colors text-center">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`absolute right-5 h-4 w-4 text-slate-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-teal-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="overflow-hidden">
                    <p className="px-6 sm:px-10 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium border-t border-slate-100 bg-slate-50/50 text-center">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
