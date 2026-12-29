import React, { useState } from 'react';
import { Product, Variant } from '../types';
import { X, Shield, Star, Plus, Minus, CheckCircle, FlaskConical, Award } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: Variant, quantity: number) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  if (!product) return null;

  const variantsList = product.variants || [
    { id: `v-${product.slug}-default`, mg: product.mg, price: product.price }
  ];

  const [selectedVariant, setSelectedVariant] = useState<Variant>(variantsList[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const handleVariantChange = (variantId: string) => {
    const found = variantsList.find(v => v.id === variantId);
    if (found) {
      setSelectedVariant(found);
    }
  };

  const handleUpdateQuantity = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  const handleAddToCartSubmit = () => {
    onAddToCart(product, selectedVariant, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[1000] overflow-y-auto pointer-events-auto flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-sm transition-opacity" 
      />

      {/* Modal Dialog container */}
      <div className="bg-paper border hairline rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row">
        {/* Left: Product Image Panel */}
        <div className="w-full md:w-1/2 bg-bone/20 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r hairline relative">
          <button 
            onClick={onClose}
            className="md:hidden absolute top-4 right-4 h-8 w-8 rounded-full bg-paper/85 text-ink hover:text-cobalt transition-colors inline-flex items-center justify-center border shadow"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="aspect-square w-full rounded-xl overflow-hidden border bg-white mb-4">
            <img referrerPolicy="no-referrer" src={product.img} alt={product.code} className="h-full w-full object-cover" />
          </div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-wider border border-green-200">
              <CheckCircle className="h-3 w-3" />
              HPLC Verified {product.purity} Purity
            </div>
            
            <p className="text-[11px] text-graphite/60 leading-relaxed font-mono">
              Chemical CAS: {product.cas || 'Not assigned'}<br />
              Structure: Lyophilised Peptide<br />
              Vial Color: Crimson Safety Seal
            </p>
          </div>
        </div>

        {/* Right: Specifications & Options panel */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
          <div className="relative">
            <button 
              onClick={onClose}
              className="hidden md:inline-flex absolute -top-2 -right-2 h-7 w-7 rounded-full bg-bone/30 text-graphite hover:text-ink transition-colors items-center justify-center"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cobalt bg-ice px-2 py-0.5 rounded">
              {product.category}
            </span>
            <h3 className="font-bold text-ink text-xl mt-2 tracking-tight">
              {product.code}
            </h3>
            <p className="text-xs text-graphite/70 font-medium mt-0.5">
              {product.name}
            </p>

            {/* Stars rating */}
            <div className="flex items-center gap-1 mt-2.5">
              <div className="flex gap-[1px]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[10px] font-bold text-ink ml-1">{product.rating || '4.9'}</span>
              <span className="text-[9px] text-graphite/50">({product.reviewsCount || '15'} reviews)</span>
            </div>

            <p className="text-xs text-graphite mt-4 leading-relaxed">
              {product.short || 'High-purity lyophilised peptide sequence synthesized for analytical, non-clinical research. Packaged and shipped in a cold temperature stable configuration.'}
            </p>

            {/* Variant Selector */}
            {variantsList.length > 1 && (
              <div className="mt-5">
                <label className="text-[10px] font-bold text-graphite uppercase tracking-wider block mb-1.5">
                  Select Weight Variant
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {variantsList.map(variant => (
                    <button
                      key={variant.id}
                      onClick={() => handleVariantChange(variant.id)}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-all ${
                        selectedVariant.id === variant.id
                          ? 'border-cobalt bg-cobalt/[0.03] text-cobalt'
                          : 'border-border bg-paper hover:bg-bone/15 text-graphite'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>{variant.mg}</span>
                        <span className="font-mono">£{variant.price.toFixed(2)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Simulated certificate of analysis check badge */}
            <div className="mt-4 border hairline bg-bone/35 p-3 rounded-xl flex gap-2 items-center">
              <Award className="h-5 w-5 text-cobalt shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-ink uppercase tracking-wide">Lab Batch Certification</p>
                <p className="text-[9px] text-graphite/70 leading-tight">HPLC/LC-MS validated sequence fidelity. COA sent automatically on purchase.</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t hairline flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <div className="leading-none">
                <span className="text-[8px] font-semibold text-graphite uppercase tracking-wider block mb-1">
                  Vial Price
                </span>
                <span className="font-extrabold text-2xl text-ink font-mono tracking-tight">
                  £{(selectedVariant.price * quantity).toFixed(2)}
                </span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-2 border hairline rounded-lg p-1 bg-bone/10">
                <button 
                  onClick={() => handleUpdateQuantity(-1)}
                  className="h-6 w-6 inline-flex items-center justify-center rounded hover:bg-bone text-graphite"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono text-sm font-bold text-ink w-6 text-center">
                  {quantity}
                </span>
                <button 
                  onClick={() => handleUpdateQuantity(1)}
                  className="h-6 w-6 inline-flex items-center justify-center rounded hover:bg-bone text-graphite"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {isAdded ? (
              <button
                disabled
                className="w-full bg-green-600 text-white py-3 rounded-xl text-xs font-bold text-center"
              >
                ✓ Compound Added To Cart
              </button>
            ) : (
              <button
                onClick={handleAddToCartSubmit}
                className="w-full bg-ink text-paper py-3 rounded-xl text-xs font-bold hover:bg-cobalt transition-colors flex items-center justify-center gap-2"
              >
                <FlaskConical className="h-4 w-4" />
                Add to Research Cart
              </button>
            )}

            <p className="text-[9px] text-center text-red-600 font-semibold uppercase tracking-wider">
              Research use only — not for human consumption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
