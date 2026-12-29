import React from 'react';
import type { Metadata } from 'next';
import { FlaskConical, Award, Truck, ShieldCheck, Zap, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Alluvi Healthcare',
  description:
    'Learn about Alluvi Healthcare UK, our >99% HPLC peptide purification standards, LC-MS verification, and UK cold-chain dispatch.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-[600px] border-b border-slate-200">
      <div className="container-edge max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
            Established 2012
          </span>
          <h1 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-5">
            About Alluvi Healthcare
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl mx-auto font-medium leading-relaxed">
            Trusted by universities, clinical labs, and independent researchers across the United Kingdom and Europe for high-precision analytical research compounds including Alluvi Retatrutide.
          </p>
        </div>

        <div className="space-y-12 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
              <div className="h-9 w-9 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                <FlaskConical className="h-5 w-5" />
              </div>
              <h2 className="font-extrabold text-slate-900 text-base">Purity Threshold Guarantee</h2>
              <p>
                Every batch of lyophilised material is routed through HPLC purification steps. The resulting chromatogram matches retention peaks to verify absolute purity thresholds before shipping approval. By strictly maintaining an average purity &gt;99.0%, we ensure reliable analytical benchmarks for biological in-vitro models.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
              <div className="h-9 w-9 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                <Award className="h-5 w-5" />
              </div>
              <h2 className="font-extrabold text-slate-900 text-base">Molecular Fidelity Verification</h2>
              <p>
                Liquid Chromatography–Mass Spectrometry (LC-MS) checks verify the sequence molecular weight. Sequence deletions or truncation by-products are identified, ensuring that the final peptide delivered matches the exact specification requested.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
            <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <Truck className="h-5 w-5 text-teal-600" />
              Cold-Chain Packaging &amp; Shipping
            </h2>
            <p>
              Humidity and fluctuating temperatures are the primary degrading factors for dry research peptides. To keep materials stable, we lyophilise them under strict freeze-dry conditions, vacuum seal them, and dispatch them inside specialized insulated cold-chain packets with protective cooling liners.
            </p>
          </div>

          <div className="border-t border-slate-200/60 pt-10 text-center space-y-3 max-w-lg mx-auto">
            <p className="text-teal-700 font-sans font-bold text-base">
              &ldquo;Supplying the clinical science frontier with flawless compound stability.&rdquo;
            </p>
            <p className="text-[11px] text-slate-400 font-medium">
              Our partner synthesis labs operate certified cleanrooms complying with international biosafety frameworks. We do not manufacture, market, or approve compounds for human diagnostic or consumer applications.
            </p>
          </div>
        </div>

        <div className="mt-20 pt-16 border-t border-slate-200/60">
          <div className="text-center mb-10 max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-teal-700 bg-teal-50 px-3 py-1 rounded-full font-mono">
              Quality Benchmarks
            </span>
            <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl sm:text-3xl mt-4">
              Six reasons researchers stay with us.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: '99%+ purity, every batch', text: 'HPLC + Mass Spec verified by an independent accredited laboratory before any batch goes on sale.', icon: FlaskConical },
              { title: 'Free Priority Shipping', text: 'Free next-day tracked delivery on UK orders over £50. Safe temperature-insulated cold pack packaging included.', icon: Truck },
              { title: 'Free reship guarantee', text: 'If an order is lost or damaged in transit, we reship immediately at zero extra cost to your laboratory.', icon: ShieldCheck },
              { title: 'Always in stock', text: 'Alluvi Retatrutide, GLP-1 analogs, Tissue Peptides, and all listed reagents are kept consistently in stock.', icon: Award },
              { title: 'Kit builder — save 20%', text: 'Mix any 5 or 10 compounds and save up to 20% automatically. Custom kit added instantly to the cart.', icon: Zap },
              { title: 'Same-day UK dispatch', text: 'Place your order before 15:00 GMT and it is prepared, packed cold, and dispatched the same working day.', icon: Check },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-teal-500/30 hover:shadow-md transition-all duration-300 relative group"
              >
                <span className="absolute top-4 right-4 font-mono text-[10px] font-bold text-teal-600/20 tracking-widest group-hover:text-teal-600/60 transition-colors">
                  0{index + 1}
                </span>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-600 mb-3 border border-teal-100">
                  <item.icon className="h-4 w-4" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-[14px]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
