import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FlaskConical, Smartphone } from 'lucide-react';
import { ARTICLES, PRODUCTS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Research Blog & Biochemical Guides',
  description:
    'Peer-reviewed biochemical notes, solid-phase synthesis insights, and storage guidelines from Alluvi Healthcare UK.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-[600px] border-b border-slate-200">
      <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
            Biochemical Science Notes
          </span>
          <h1 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-5">
            The Research Blog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl mx-auto font-medium leading-relaxed">
            Educational literature discussing solid-phase peptide synthesis, sequence fidelity, and chemical holding variables. For scientific literacy reference only.
          </p>
        </div>

        <div className="mb-24" id="blog-articles">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-teal-700 bg-teal-50 px-3 py-1 rounded-full font-bold">
                From the lab
              </span>
              <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl sm:text-3xl mt-3">
                Research notes &amp; guides
              </h2>
            </div>
            <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase font-bold">
              Educational Reference Only
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-teal-500/30 transition-all duration-300 cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 flex items-center justify-center relative">
                  <img
                    referrerPolicy="no-referrer"
                    src={article.cover}
                    alt={article.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white border border-slate-200 text-teal-700 text-[9px] font-mono font-bold px-2.5 py-1 rounded shadow-sm">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 space-y-2">
                  <p className="font-mono text-[10px] text-slate-400 tracking-wider font-semibold">
                    {article.date} · {article.readingMins} min read
                  </p>
                  <h3 className="font-sans font-extrabold text-slate-900 text-base leading-snug group-hover:text-teal-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 font-medium line-clamp-3 pt-1">
                    {article.excerpt}
                  </p>
                  <div className="pt-4 flex items-center gap-1.5 text-xs text-teal-600 font-bold group-hover:underline mt-auto">
                    Read full biochemical analysis <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mb-24">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-teal-700 bg-teal-50 px-3 py-1 rounded-full font-bold">
                Format Innovation
              </span>
              <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl sm:text-3xl mt-3">
                Research Intranasal Sprays
              </h2>
            </div>
            <Link
              href={`/products?category=${encodeURIComponent('Nasal Sprays')}`}
              className="text-xs font-bold text-teal-600 hover:underline cursor-pointer tracking-wider"
            >
              View All Nasal Sprays →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {PRODUCTS.filter((p) => p.category === 'Nasal Sprays')
              .slice(0, 4)
              .map((product) => (
                <div
                  key={product.slug}
                  className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-teal-500/30 hover:shadow-md transition-all duration-300 shadow-sm"
                >
                  <div className="aspect-[4/3] bg-slate-50 p-3 flex items-center justify-center border-b border-slate-100 relative">
                    <Smartphone className="h-6 w-6 text-teal-600/20 absolute top-3 right-3" />
                    <span className="font-mono text-[8px] bg-teal-600 text-white px-2 py-0.5 rounded font-bold uppercase absolute bottom-2 left-2 shadow-sm">
                      Nasal Format
                    </span>
                    <div className="h-16 w-16 rounded-full bg-teal-50 flex items-center justify-center border border-teal-100">
                      <FlaskConical className="h-6 w-6 text-teal-600" />
                    </div>
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <Link
                        href={`/products/${product.slug}`}
                        className="block font-bold text-[13px] text-slate-900 hover:text-teal-700 leading-tight truncate transition-colors"
                      >
                        {product.code}
                      </Link>
                      <p className="text-[10px] text-slate-500 truncate mt-1 font-medium">
                        {product.name}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-mono text-xs font-extrabold text-slate-900">
                        £{product.price.toFixed(2)}
                      </span>
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-[11px] font-bold text-teal-600 hover:underline cursor-pointer"
                      >
                        Select →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="pt-12 border-t border-slate-200">
          <div className="text-center mb-12 max-w-xl mx-auto">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-teal-700 bg-teal-50 px-3 py-1 rounded-full font-bold border border-teal-100">
              Methodology
            </span>
            <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-3xl mt-4">
              From synthesis to your lab.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-6 left-[16.6%] right-[16.6%] h-0.5 bg-slate-200 z-0" />
            {[
              { step: '01', title: 'Synthesized in the UK', text: 'Solid-phase peptide synthesis (SPPS) in ISO-certified UK contract labs. Verified sequence accuracy.' },
              { step: '02', title: 'Third-party verified', text: 'Every production batch is routed to an independent accredited laboratory for HPLC purity and LC-MS identification.' },
              { step: '03', title: 'Safe cold-chain dispatch', text: 'Vials are packed into insulated cold containers with temperature stabilizing cooling packs for next-day UK arrival.' },
            ].map((proc, index) => (
              <div key={index} className="flex flex-col items-center text-center relative z-10">
                <div className="h-12 w-12 rounded-full bg-white border-2 border-teal-600 flex items-center justify-center shadow-md font-mono text-xs font-bold text-teal-600 mb-4">
                  {proc.step}
                </div>
                <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">
                  {proc.title}
                </h3>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed max-w-xs font-medium">
                  {proc.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
