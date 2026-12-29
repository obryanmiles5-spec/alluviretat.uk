import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CheckCircle,
  ChevronRight,
  FlaskConical,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product, Variant } from '../types';

interface ProductDetailPageProps {
  onAddToCart: (product: Product, variant: Variant, quantity: number) => void;
  onOpenCart: () => void;
}

export default function ProductDetailPage({
  onAddToCart,
  onOpenCart,
}: ProductDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) ?? null,
    [slug]
  );

  const variantsList = useMemo<Variant[]>(() => {
    if (!product) return [];
    return product.variants && product.variants.length > 0
      ? product.variants
      : [{ id: `v-${product.slug}-default`, mg: product.mg, price: product.price }];
  }, [product]);

  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
    variantsList[0] ?? null
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  // Sync variant & reset controls whenever the route slug changes
  useEffect(() => {
    setSelectedVariant(variantsList[0] ?? null);
    setQuantity(1);
    setIsAdded(false);
  }, [slug, variantsList]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.category === product.category
    );
    const others = PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  if (!product || !selectedVariant) {
    return (
      <div className="py-24 bg-slate-50 min-h-[60vh] border-b border-slate-200">
        <div className="max-w-xl mx-auto px-4 text-center space-y-5">
          <FlaskConical className="h-12 w-12 text-slate-300 mx-auto" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Compound Not Found
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            The requested research compound could not be located in our current catalog.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors"
            >
              Browse All Products
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold px-5 py-3 rounded-xl transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAddToCartSubmit = () => {
    onAddToCart(product, selectedVariant, quantity);
    setIsAdded(true);
    onOpenCart();
    setTimeout(() => {
      setIsAdded(false);
    }, 1800);
  };

  return (
    <div className="py-8 sm:py-14 bg-slate-50 min-h-[70vh] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 mb-6"
        >
          <Link to="/" className="hover:text-teal-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link to="/products" className="hover:text-teal-600 transition-colors">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link
            to={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-teal-600 transition-colors"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold truncate max-w-[220px] sm:max-w-none">
            {product.code}
          </span>
        </nav>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-teal-700 mb-6 cursor-pointer transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        {/* Main Contiguous PDP Module */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Sticky Product Media & Lab Specs */}
            <div className="lg:col-span-5 bg-slate-50/70 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between gap-6">
              <div className="aspect-square w-full rounded-2xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center p-6">
                <img
                  referrerPolicy="no-referrer"
                  src={product.img}
                  alt={product.code}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-700">
                  <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>HPLC Verified {product.purity} Purity</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-600">Batch Tested</span>
                </div>

                <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200 text-xs">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Classification
                    </dt>
                    <dd className="font-semibold text-slate-800 mt-0.5">
                      {product.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      CAS Number
                    </dt>
                    <dd className="font-mono font-semibold text-slate-800 mt-0.5">
                      {product.cas || 'Research Standard'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Formulation
                    </dt>
                    <dd className="font-semibold text-slate-800 mt-0.5">
                      Lyophilised Peptide
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Storage
                    </dt>
                    <dd className="font-semibold text-slate-800 mt-0.5">
                      2°C – 8°C / -20°C
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right: Purchase & Specifications Column */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold text-teal-700 tracking-wide">
                  {product.category} · {product.purity} Analytical Grade
                </p>

                <h1 className="text-2xl sm:text-4xl font-sans font-extrabold text-slate-900 tracking-tight mt-2">
                  {product.code}
                </h1>

                <p className="text-sm text-slate-500 font-medium mt-1.5">
                  {product.name}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-teal-500 text-teal-500"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-900 tabular-nums">
                    {product.rating || '4.9'}
                  </span>
                  <span className="text-xs text-slate-400">
                    ({product.reviewsCount || 24} verified laboratory orders)
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mt-6">
                  {product.short ||
                    'High-purity lyophilised peptide sequence synthesized for analytical, non-clinical research. Packaged and dispatched in a cold temperature-controlled configuration.'}
                </p>

                {/* Variant Selector */}
                {variantsList.length > 0 && (
                  <div className="mt-7">
                    <label className="text-xs font-bold text-slate-700 block mb-2.5">
                      Select Variant / Concentration
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {variantsList.map((variant) => {
                        const isSelected = selectedVariant.id === variant.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() => setSelectedVariant(variant)}
                            className={`px-4 py-3 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                              isSelected
                                ? 'border-teal-600 bg-teal-50 text-teal-900 shadow-sm'
                                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <span>{variant.mg}</span>
                            <span className="font-mono tabular-nums">
                              £{variant.price.toFixed(2)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Lab Batch Certification & COA Link */}
                <div className="mt-6 border border-slate-200 bg-slate-50/70 p-4 rounded-xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Award className="h-5 w-5 text-teal-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900">
                        Third-Party Batch Certification
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        HPLC &amp; LC-MS verified sequence fidelity with downloadable COA.
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/coa"
                    className="text-xs font-bold text-teal-700 hover:underline whitespace-nowrap shrink-0"
                  >
                    View COA
                  </Link>
                </div>
              </div>

              {/* Price, Quantity & Add to Cart */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 block">
                      Total Price ({selectedVariant.mg})
                    </span>
                    <span className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums tracking-tight">
                      £{(selectedVariant.price * quantity).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 border border-slate-200 rounded-xl p-1.5 bg-slate-50">
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      aria-label="Decrease quantity"
                      className="h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-white text-slate-700 cursor-pointer transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-mono text-sm font-bold text-slate-900 w-8 text-center tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => prev + 1)}
                      aria-label="Increase quantity"
                      className="h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-white text-slate-700 cursor-pointer transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCartSubmit}
                  className={`w-full py-3.5 px-6 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-teal-600 hover:bg-teal-700 text-white'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  {isAdded ? 'Added to Research Cart' : 'Add to Research Cart'}
                </button>

                <p className="text-[11px] text-center text-red-600 font-semibold">
                  Research use only — strictly not for human or veterinary consumption.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Compounds */}
        {relatedProducts.length > 0 && (
          <section className="mt-14">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Related Compounds
              </h2>
              <Link
                to="/products"
                className="text-xs font-bold text-teal-600 hover:underline"
              >
                Full Catalogue
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/products/${rel.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-teal-500/40 hover:shadow-md transition-all"
                >
                  <div className="aspect-square bg-slate-50 border-b border-slate-100 flex items-center justify-center p-5">
                    <img
                      referrerPolicy="no-referrer"
                      src={rel.img}
                      alt={rel.code}
                      loading="lazy"
                      className="h-28 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-teal-700">
                        {rel.category}
                      </p>
                      <h3 className="text-sm font-extrabold text-slate-900 mt-0.5 truncate group-hover:text-teal-700 transition-colors">
                        {rel.code}
                      </h3>
                    </div>
                    <p className="mt-3 font-mono text-sm font-bold text-slate-900 tabular-nums">
                      £{rel.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
