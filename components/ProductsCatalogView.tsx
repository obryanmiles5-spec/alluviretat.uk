'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FlaskConical, ShoppingBag, Sparkles } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '@/lib/data';
import { useStore } from '@/components/StoreProvider';

export default function ProductsCatalogView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { directAddToCart } = useStore();

  const rawCategory = searchParams.get('category');
  const selectedCategory = rawCategory && CATEGORIES.includes(rawCategory) ? rawCategory : 'All Peptides';
  const searchQuery = searchParams.get('q') ?? '';

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Peptides' || product.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        product.code.toLowerCase().includes(q) ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        (product.cas && product.cas.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCategorySelect = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'All Peptides') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : '/products');
  };

  const handleClearSearch = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('q');
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : '/products');
  };

  return (
    <div className="py-8 sm:py-16 bg-slate-50 min-h-[600px] border-b border-slate-200" id="shop-top">
      <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
            Lab Certified Inventory
          </span>
          <h1 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-4">
            Research Peptide Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl font-medium">
            Accredited solid-phase synthesis dry compounds from Alluvi Healthcare. Average sequence purity &gt;99.0% verified via high-performance chromatography.
          </p>

          <div className="flex flex-wrap gap-2.5 mt-6 justify-center sm:justify-start">
            <Link
              href="/kit-builder"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 px-3.5 py-2 rounded-xl transition-colors border border-teal-200 shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Build Custom Assay Kit (20% OFF)
            </Link>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-white hover:bg-slate-50 px-3.5 py-2 rounded-xl transition-colors border border-slate-200 shadow-sm"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              Reconstitution Calculator
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 space-y-2 lg:sticky lg:top-24">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 block">
              Filter Classifications
            </h2>
            <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategorySelect(cat)}
                  className={`px-4 py-3 rounded-xl text-xs font-bold text-left whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-teal-600 text-white shadow-sm border border-teal-600'
                      : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200 shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-9">
            <div className="flex justify-between items-center mb-6 pb-2 border-b border-slate-200">
              <span className="text-xs font-bold text-slate-500">
                Showing {filteredProducts.length} certified compounds
              </span>
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="text-xs text-teal-600 font-bold hover:underline cursor-pointer"
                >
                  Clear Search (&ldquo;{searchQuery}&rdquo;)
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-slate-300 rounded-2xl bg-white shadow-sm">
                <FlaskConical className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                <p className="font-bold text-slate-800 text-sm">No research compounds found</p>
                <p className="text-xs text-slate-500 mt-1">
                  Try modifying your search or choosing another classification filter.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product.slug}
                    className="group border border-slate-200 bg-white rounded-xl overflow-hidden hover:shadow-lg hover:border-teal-500/30 transition-all duration-300 flex flex-col justify-between"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative aspect-square bg-slate-50 flex items-center justify-center p-6 border-b border-slate-100"
                    >
                      <img
                        referrerPolicy="no-referrer"
                        src={product.img}
                        alt={product.code}
                        loading="lazy"
                        className="h-28 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 left-2.5 font-mono text-[9px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-100 shadow-sm">
                        {product.purity} Pure
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 text-[9px] text-slate-400 font-medium font-mono">
                        CAS: {product.cas || 'Custom'}
                      </span>
                    </Link>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[10px] text-teal-700 uppercase tracking-wider font-semibold">
                          {product.category}
                        </p>
                        <Link
                          href={`/products/${product.slug}`}
                          className="block font-extrabold text-sm text-slate-900 hover:text-teal-700 tracking-tight mt-1 transition-colors"
                        >
                          {product.code}
                        </Link>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-snug font-medium">
                          {product.short || `${product.name} synthesized for analytical scientific assays.`}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[8px] text-slate-400 uppercase tracking-wider block leading-none font-bold">
                              Starting Variant
                            </span>
                            <span className="font-bold text-sm text-slate-900 font-mono">
                              £{product.price.toFixed(2)}
                            </span>
                          </div>
                          <Link
                            href={`/products/${product.slug}`}
                            className="text-teal-600 hover:text-teal-700 text-[11px] font-bold cursor-pointer hover:underline"
                          >
                            View Specs →
                          </Link>
                        </div>

                        <button
                          type="button"
                          onClick={() => directAddToCart(product)}
                          className="w-full bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 text-white" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
