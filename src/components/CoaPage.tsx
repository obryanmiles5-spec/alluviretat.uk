import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Download, FileText, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data';

export default function CoaPage() {
  const [search, setSearch] = useState('');

  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Certificates of Analysis (COA)
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Search for your product to download the latest third-party batch testing reports.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-teal-500 focus:border-teal-500 sm:text-sm transition-colors"
              placeholder="Search by product name or code (e.g. BPC-157)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden">
          <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div key={product.slug} className="p-4 sm:p-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="hidden sm:block h-12 w-12 rounded-lg bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                      <FileText className="h-6 w-6 text-teal-600" />
                    </div>
                    <div>
                      <Link
                        to={`/products/${product.slug}`}
                        className="text-sm font-bold text-slate-900 hover:text-teal-700 hover:underline transition-colors"
                      >
                        {product.code}
                      </Link>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{product.name}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          Tested
                        </span>
                        <span className="text-[10px] text-slate-500">
                          Purity: {product.purity || '>99%'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('COA document download is a placeholder in this demo.');
                      }}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 border border-slate-300 shadow-sm text-xs font-semibold rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors"
                    >
                      <Download className="h-4 w-4 text-slate-500" />
                      Download PDF
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center">
                <FileText className="mx-auto h-12 w-12 text-slate-300" />
                <h3 className="mt-2 text-sm font-medium text-slate-900">No results found</h3>
                <p className="mt-1 text-sm text-slate-500">We couldn't find any COAs matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
