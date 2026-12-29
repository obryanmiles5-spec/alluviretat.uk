import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-24 bg-slate-50 min-h-[60vh] border-b border-slate-200">
      <div className="max-w-xl mx-auto px-4 text-center space-y-5">
        <p className="font-mono text-xs font-bold text-teal-700 tracking-widest uppercase">
          404 · Route Not Found
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          The link you followed does not match a page or product in our catalog.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors"
          >
            Return Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold px-5 py-3 rounded-xl transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
