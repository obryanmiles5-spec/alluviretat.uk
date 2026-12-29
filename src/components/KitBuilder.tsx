import React, { useState, useMemo } from 'react';
import { Product, Variant } from '../types';
import { PRODUCTS } from '../data';
import { Plus, Trash2, HelpCircle, Package, ArrowRight, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface KitBuilderProps {
  onAddKitToCart: (kitName: string, items: { product: Product; variant: Variant }[], totalPrice: number) => void;
}

export default function KitBuilder({ onAddKitToCart }: KitBuilderProps) {
  const [kitSize, setKitSize] = useState<5 | 10>(5);
  const [selectedItems, setSelectedItems] = useState<{ product: Product; variant: Variant }[]>([]);
  const [kitName, setKitName] = useState<string>('My Custom Assay Kit');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const discountPercent = kitSize === 5 ? 15 : 20;

  // Filter out non-peptide items like bacteriostatic water if desired, but they are allowed as well
  const availableProducts = useMemo(() => {
    return PRODUCTS.filter(p => p.slug !== 'bacteriostatic-water');
  }, []);

  const handleAddItem = (product: Product) => {
    if (selectedItems.length >= kitSize) return;
    
    // Choose the first variant by default
    const variant = product.variants?.[0] || { id: `v-${product.slug}-default`, mg: product.mg, price: product.price };
    setSelectedItems(prev => [...prev, { product, variant }]);
  };

  const handleRemoveItem = (index: number) => {
    setSelectedItems(prev => prev.filter((_, i) => i !== index));
  };

  const totals = useMemo(() => {
    const subtotal = selectedItems.reduce((acc, curr) => acc + curr.variant.price, 0);
    const discount = (subtotal * discountPercent) / 100;
    const total = subtotal - discount;
    return {
      subtotal,
      discount,
      total: parseFloat(total.toFixed(2))
    };
  }, [selectedItems, discountPercent]);

  const handleSizeChange = (size: 5 | 10) => {
    setKitSize(size);
    // Trim selection if changing from 10 to 5
    if (selectedItems.length > size) {
      setSelectedItems(prev => prev.slice(0, size));
    }
  };

  const handleAddKitToCartSubmit = () => {
    if (selectedItems.length < kitSize) return;
    onAddKitToCart(kitName, selectedItems, totals.total);
    setSuccessMessage(`"${kitName}" added to cart with a ${discountPercent}% discount!`);
    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);
    // Reset selection
    setSelectedItems([]);
  };

  return (
    <div className="bg-paper border-b hairline py-12 lg:py-20 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute left-[-200px] top-[-100px] w-[500px] h-[500px] bg-cobalt/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="container-edge max-w-6xl relative z-10">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt bg-ice px-3 py-1 rounded-full">Interactive Kit Builder</span>
          <h2 className="font-bold text-ink tracking-tight mt-3 text-3xl sm:text-4xl">Mix &amp; Save up to 20%</h2>
          <p className="mt-2 text-sm text-graphite/80">
            Select standard lyophilised peptide vials to create your customized test bundle. Discounts are automatically calculated and applied in real-time.
          </p>
        </div>

        {/* Size Selection Toggle */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => handleSizeChange(5)}
            className={`flex-1 max-w-[240px] rounded-2xl border p-4 text-left transition-all ${
              kitSize === 5
                ? 'border-cobalt bg-cobalt/[0.03] shadow-sm'
                : 'border-border bg-paper hover:bg-bone/20'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-graphite/60 uppercase tracking-wider">5-Vial Bundle</span>
              {kitSize === 5 && <Check className="h-4 w-4 text-cobalt" />}
            </div>
            <p className="text-2xl font-bold text-ink mt-1">15% OFF</p>
            <p className="text-xs text-graphite/70 mt-1 leading-snug">Mix any 5 compounds and save 15% automatically.</p>
          </button>

          <button
            onClick={() => handleSizeChange(10)}
            className={`flex-1 max-w-[240px] rounded-2xl border p-4 text-left transition-all ${
              kitSize === 10
                ? 'border-cobalt bg-cobalt/[0.03] shadow-sm'
                : 'border-border bg-paper hover:bg-bone/20'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-graphite/60 uppercase tracking-wider">10-Vial Bundle</span>
              {kitSize === 10 && <Check className="h-4 w-4 text-cobalt" />}
            </div>
            <p className="text-2xl font-bold text-cobalt mt-1">20% OFF</p>
            <p className="text-xs text-graphite/70 mt-1 leading-snug">Mix any 10 compounds and save 20% automatically.</p>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* List of Available Peptides */}
          <div className="lg:col-span-7 bg-paper border hairline rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4 pb-3 border-b hairline">
              <h3 className="font-semibold text-ink text-sm uppercase tracking-wider">
                Select Peptides ({availableProducts.length} available)
              </h3>
              <span className="text-[11px] text-graphite/50 font-medium">Click + to add</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1 no-scrollbar">
              {availableProducts.map(product => {
                const isFull = selectedItems.length >= kitSize;
                return (
                  <div
                    key={product.slug}
                    className="border hairline rounded-xl p-3 flex items-center justify-between gap-3 bg-paper hover:bg-bone/10 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 bg-bone/40 rounded-lg overflow-hidden flex items-center justify-center">
                        <img referrerPolicy="no-referrer" src={product.img} alt={product.code} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-[13px] text-ink truncate leading-tight">
                          {product.code}
                        </p>
                        <p className="text-[11px] text-graphite/60 truncate mt-0.5">
                          {product.mg} · {product.category}
                        </p>
                        <p className="font-mono text-xs text-cobalt font-bold mt-0.5">
                          £{product.price.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <button
                      disabled={isFull}
                      onClick={() => handleAddItem(product)}
                      className={`h-7 w-7 rounded-lg inline-flex items-center justify-center shrink-0 transition-colors ${
                        isFull
                          ? 'bg-bone text-graphite/30 cursor-not-allowed'
                          : 'bg-ice text-cobalt hover:bg-cobalt hover:text-white'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Kit Container Box preview */}
          <div className="lg:col-span-5 bg-bone/35 border border-dashed rounded-2xl p-5 sm:p-6 shadow-inner relative flex flex-col justify-between min-h-[460px]">
            <div>
              {/* Kit Name details */}
              <div className="mb-4">
                <label className="text-[10px] font-semibold text-graphite/50 uppercase tracking-wider block mb-1">
                  Kit Bundle Label Name
                </label>
                <input
                  type="text"
                  value={kitName}
                  onChange={(e) => setKitName(e.target.value)}
                  className="w-full bg-paper border hairline rounded-lg px-3 py-2 text-xs font-semibold text-ink focus:outline-none focus:ring-1 focus:ring-cobalt"
                  placeholder="e.g. My Custom Assay Kit"
                />
              </div>

              {/* Kit Slots */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[11px] font-semibold text-ink uppercase tracking-wider">
                    Asssembled Vials ({selectedItems.length} / {kitSize})
                  </span>
                  <span className="text-xs text-cobalt font-mono font-bold">
                    {kitSize - selectedItems.length} slots left
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2 mb-4">
                  {Array.from({ length: kitSize }).map((_, index) => {
                    const item = selectedItems[index];
                    return (
                      <div
                        key={index}
                        className={`aspect-square rounded-xl border flex flex-col items-center justify-center relative overflow-hidden group ${
                          item
                            ? 'border-cobalt bg-paper shadow-sm'
                            : 'border-dashed border-slate-300 bg-paper/30'
                        }`}
                      >
                        {item ? (
                          <>
                            <div className="w-full h-full p-1 flex flex-col justify-between items-center relative">
                              <span className="font-mono text-[9px] font-bold text-ink uppercase text-center break-words max-w-full leading-none">
                                {item.product.code}
                              </span>
                              <span className="text-[8px] text-graphite/60 leading-none">
                                {item.variant.mg}
                              </span>
                              
                              {/* Remove button */}
                              <button
                                onClick={() => handleRemoveItem(index)}
                                className="absolute inset-0 bg-red-600/90 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </>
                        ) : (
                          <Package className="h-4 w-4 text-slate-300" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Price calculation and Checkout add */}
            <div className="border-t hairline pt-4 bg-paper/50 -mx-5 -mb-5 p-5 rounded-b-2xl">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-xs text-graphite">
                  <span>Subtotal:</span>
                  <span className="font-mono">£{totals.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-green-600 font-medium">
                  <span>Kit Discount ({discountPercent}%):</span>
                  <span className="font-mono">-£{totals.discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-ink pt-2 border-t hairline">
                  <span>Kit Bundle Price:</span>
                  <span className="font-mono text-cobalt">£{totals.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Action buttons */}
              {selectedItems.length < kitSize ? (
                <div className="text-center text-xs text-graphite/60 bg-bone/50 py-3 rounded-lg border">
                  Please add {kitSize - selectedItems.length} more vial(s) to finalize and buy your kit.
                </div>
              ) : (
                <button
                  onClick={handleAddKitToCartSubmit}
                  className="w-full bg-ink text-paper py-3 rounded-xl text-xs font-bold hover:bg-cobalt transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  Add Custom Kit to Cart
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              {successMessage && (
                <div className="mt-3 bg-green-50 text-green-700 text-xs py-2 px-3 rounded-lg border border-green-200 text-center font-medium animate-pulse">
                  {successMessage}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
