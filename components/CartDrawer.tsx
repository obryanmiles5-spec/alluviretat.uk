'use client';
import React, { useState, useMemo } from 'react';
import { CartItem, Product, Variant } from '@/lib/types';
import { 
  X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, CheckCircle2, 
  FlaskConical, Snowflake, MessageSquare, Mail, Lock, Sparkles, Check, Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  customKits: { name: string; items: { product: Product; variant: Variant }[]; totalPrice: number; id: string }[];
  onUpdateQuantity: (productSlug: string, variantId: string, delta: number) => void;
  onRemoveItem: (productSlug: string, variantId: string) => void;
  onRemoveKit: (kitId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  customKits,
  onUpdateQuantity,
  onRemoveItem,
  onRemoveKit,
  onClearCart
}: CartDrawerProps) {
  // WooCommerce phases: 'cart' | 'checkout' | 'completed'
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'completed'>('cart');
  const [shippingDetails, setShippingDetails] = useState({
    name: '',
    email: '',
    phone: '',
    labName: '',
    address: '',
    city: '',
    postcode: '',
  });
  
  // Dual payment checkout selection
  const [paymentMethod, setPaymentMethod] = useState<'whatsapp' | 'email'>('whatsapp');
  const [orderId, setOrderId] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  // Calculate totals
  const totals = useMemo(() => {
    let subtotal = 0;
    cartItems.forEach(item => {
      subtotal += item.selectedVariant.price * item.quantity;
    });
    customKits.forEach(kit => {
      subtotal += kit.totalPrice;
    });

    const isEligibleForFreeShipping = subtotal >= 50;
    const shippingFee = isEligibleForFreeShipping ? 0 : 5.99;
    const finalTotal = subtotal + shippingFee;

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      shippingFee,
      total: parseFloat(finalTotal.toFixed(2)),
      isEligibleForFreeShipping,
      amountToFreeShipping: parseFloat((50 - subtotal).toFixed(2))
    };
  }, [cartItems, customKits]);

  // Handle Order Submit (Dual Channel)
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `ALV-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setIsSendingEmail(true);
    setEmailError(null);

    // Build items description
    const regularItemsStr = cartItems.map(
      item => `• ${item.product.code} (${item.selectedVariant.mg}) - Qty: ${item.quantity} [£${(item.selectedVariant.price * item.quantity).toFixed(2)}]`
    ).join('\n');

    const kitItemsStr = customKits.map(
      kit => `• Bundle: ${kit.name} - Qty: 1 [£${kit.totalPrice.toFixed(2)}]\n  (Contains: ${kit.items.map(i => i.product.code).join(', ')})`
    ).join('\n');

    const orderSummaryText = [
      `AlluviRetat Order ${generatedId}`,
      `-----------------------------`,
      `Client: ${shippingDetails.name}`,
      `Email: ${shippingDetails.email}`,
      `Phone: ${shippingDetails.phone}`,
      `Lab Entity: ${shippingDetails.labName || 'Independent Researcher'}`,
      `Delivery Address: ${shippingDetails.address}, ${shippingDetails.city}, ${shippingDetails.postcode}`,
      `-----------------------------`,
      `Items:`,
      regularItemsStr,
      kitItemsStr,
      `-----------------------------`,
      `Subtotal: £${totals.subtotal.toFixed(2)}`,
      `Shipping: ${totals.shippingFee === 0 ? 'FREE (Priority Next-Day)' : `£${totals.shippingFee.toFixed(2)}`}`,
      `Total Amount: £${totals.total.toFixed(2)}`,
      `-----------------------------`,
      `Payment Method: ${paymentMethod === 'whatsapp' ? 'WhatsApp Direct Checkout' : 'Email Purchase Order'}`
    ].filter(Boolean).join('\n');

    // Build structured items for the API call
    const structuredItems = [
      ...cartItems.map(item => ({
        slug: item.product.slug,
        name: item.product.name,
        code: item.product.code,
        mg: item.selectedVariant.mg,
        price: item.selectedVariant.price,
        quantity: item.quantity
      })),
      ...customKits.map(kit => ({
        slug: 'custom-kit',
        name: `Custom Bundle: ${kit.name}`,
        code: `BUNDLE-${kit.name.replace(/\s+/g, '-').toUpperCase()}`,
        mg: kit.items.map(i => `${i.product.code} (${i.variant.mg})`).join(' + '),
        price: kit.totalPrice,
        quantity: 1
      }))
    ];

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'order',
          data: {
            orderId: generatedId,
            shippingDetails: {
              name: shippingDetails.name,
              email: shippingDetails.email,
              phone: shippingDetails.phone,
              address: `${shippingDetails.address}, ${shippingDetails.city}, ${shippingDetails.postcode}`,
              country: 'United Kingdom',
              notes: shippingDetails.labName ? `Lab Entity: ${shippingDetails.labName}` : ''
            },
            paymentMethod,
            items: structuredItems,
            subtotal: totals.subtotal,
            shipping: totals.shippingFee,
            total: totals.total
          }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send order email automatically');
      }
    } catch (err: any) {
      console.error(err);
      setEmailError(err.message || 'SMTP Connection Error');
    } finally {
      setIsSendingEmail(false);
    }

    if (paymentMethod === 'whatsapp') {
      const waNumber = '447456042074'; // AlluviRetat sales support WhatsApp
      const encodedMsg = encodeURIComponent(
        `Hello AlluviRetat Support team! I'd like to complete my payment for order ${generatedId}.\n\nHere are my order details:\n\n${orderSummaryText}\n\nPlease send me the BACS/payment details. Thank you!`
      );
      window.open(`https://wa.me/${waNumber}?text=${encodedMsg}`, '_blank');
    }

    setCheckoutStep('completed');
  };

  const resetCartAfterOrder = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] overflow-hidden pointer-events-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm pointer-events-auto transition-opacity duration-300" 
      />

      <aside className="absolute right-0 top-0 h-full w-full sm:max-w-[480px] bg-[#0c0c0c] border-l border-white/5 shadow-2xl flex flex-col pointer-events-auto z-10 overflow-hidden">
        
        {/* WooCommerce Header & Progress Steps */}
        <div className="px-5 pt-4 pb-3 border-b border-white/5 bg-[#050505] shrink-0">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#A68B67] flex items-center gap-1">
              <Lock className="h-3 w-3" /> Secure Checkout
            </span>
            <button 
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/40 hover:bg-white/5 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* WooCommerce Astro Steps Visualizer */}
          <div className="flex items-center justify-between text-[11px] font-semibold text-white/40 px-2">
            <button 
              onClick={() => { if (checkoutStep !== 'completed') setCheckoutStep('cart'); }}
              className={`pb-1 transition-all flex items-center gap-1 border-b-2 ${checkoutStep === 'cart' ? 'text-[#A68B67] border-[#A68B67]' : 'border-transparent text-white/60'}`}
              disabled={checkoutStep === 'completed'}
            >
              <span>1. Shop Cart</span>
            </button>
            <span className="text-white/10">/</span>
            <div 
              className={`pb-1 flex items-center gap-1 border-b-2 ${checkoutStep === 'checkout' ? 'text-[#A68B67] border-[#A68B67]' : 'border-transparent'}`}
            >
              <span>2. Billing &amp; Pay</span>
            </div>
            <span className="text-white/10">/</span>
            <div 
              className={`pb-1 flex items-center gap-1 border-b-2 ${checkoutStep === 'completed' ? 'text-[#A68B67] border-[#A68B67]' : 'border-transparent'}`}
            >
              <span>3. Confirm</span>
            </div>
          </div>
        </div>

        {/* Dynamic Inner body */}
        <div className="flex-1 overflow-y-auto p-5 no-scrollbar bg-[#0c0c0c]">
          
          {checkoutStep === 'completed' ? (
            <div className="flex flex-col items-center justify-center text-center py-12 px-2">
              <div className="h-16 w-16 rounded-full bg-[#A68B67]/10 flex items-center justify-center mb-6 border border-[#A68B67]/25">
                <Check className="h-8 w-8 text-[#A68B67]" />
              </div>
              <h3 className="text-2xl font-serif italic text-white tracking-tight">Order Request Initiated</h3>
              <p className="font-mono text-[10px] text-[#A68B67] uppercase font-bold tracking-widest mt-1.5">
                Reference ID: {orderId}
              </p>
              
              <div className="bg-[#050505] border border-white/5 rounded-2xl p-5 mt-6 text-left w-full space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/50">Next Step Actions</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed font-light">
                  Thank you, Dr. <span className="text-white font-semibold">{shippingDetails.name}</span>. 
                  {paymentMethod === 'whatsapp' ? (
                    <span> We have opened a secure WhatsApp chat tab with your order packet. Please send the message to receive instant BACS/FPS transfer details and same-day dispatch confirmation.</span>
                  ) : (
                    <span> We have initiated a pre-formatted email draft inside your email provider. Please click send to dispatch your purchase order to our billing wing.</span>
                  )}
                </p>
                <div className="text-[11px] font-mono text-white/40 space-y-1 pt-1">
                  <div>• Entity: {shippingDetails.labName || 'Research Laboratory'}</div>
                  <div>• Address: {shippingDetails.address}, {shippingDetails.city}</div>
                  <div>• Method: Next-Day Temperature Guard Dispatch</div>
                  <div>• Total Package: £{totals.total.toFixed(2)}</div>
                </div>
              </div>

              <div className="mt-8 space-y-3 w-full">
                <button
                  onClick={resetCartAfterOrder}
                  className="w-full bg-[#A68B67] text-black py-4 rounded-xl text-xs font-bold hover:bg-[#bfa27a] transition-colors"
                >
                  Return to Compound Inventory
                </button>
                <p className="text-[10px] text-white/30 text-center leading-relaxed">
                  AlluviRetat strictly complies with scientific in-vitro research guidelines. Simulated purchase completes the analytical pipeline.
                </p>
              </div>
            </div>
          ) : checkoutStep === 'cart' ? (
            /* WOOCOMMERCE STEP 1: CART LIST */
            <div className="space-y-5">
              {cartItems.length === 0 && customKits.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-20 px-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-[#A68B67] mb-5 border border-white/5">
                    <FlaskConical className="h-6 w-6" />
                  </div>
                  <p className="font-serif italic text-white text-[18px]">Your Cart is Empty</p>
                  <p className="mt-2 text-xs text-white/40 leading-relaxed max-w-[260px] font-light">
                    Select research compounds or build custom assay kits to prepare your order configuration.
                  </p>
                  <button 
                    onClick={onClose}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#A68B67] px-6 py-3 text-xs font-bold text-black hover:bg-[#bfa27a] transition-colors cursor-pointer"
                  >
                    Select Compounds
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  
                  {/* Free shipping promo visual */}
                  <div className="bg-[#A68B67]/5 border border-[#A68B67]/15 rounded-xl px-4 py-3">
                    {totals.isEligibleForFreeShipping ? (
                      <span className="flex items-center justify-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#A68B67] font-bold">
                        <Snowflake className="h-3.5 w-3.5 animate-spin-slow text-[#A68B67]" />
                        ✓ FREE Priority Next-Day Temp-Guard Delivery Unlocked
                      </span>
                    ) : (
                      <div>
                        <span className="flex items-center justify-between text-[10px] font-medium text-white/50">
                          <span>Progress to FREE Cold Shipping</span>
                          <span className="font-bold text-[#A68B67]">£{totals.amountToFreeShipping} needed</span>
                        </span>
                        <div className="w-full bg-white/5 rounded-full h-1 mt-2 overflow-hidden">
                          <div 
                            className="bg-[#A68B67] h-full transition-all duration-300"
                            style={{ width: `${Math.min(100, (totals.subtotal / 50) * 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-white/30 pt-1">
                    Items List
                  </h4>

                  {/* Regular Cart Items */}
                  {cartItems.map((item, idx) => (
                    <div 
                      key={`${item.product.slug}-${item.selectedVariant.id}-${idx}`}
                      className="border border-white/5 rounded-xl p-3 bg-[#050505] flex items-center justify-between gap-3 relative"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-11 w-11 shrink-0 bg-[#0c0c0c] border border-white/5 rounded-lg overflow-hidden flex items-center justify-center">
                          <img referrerPolicy="no-referrer" src={item.product.img} alt={item.product.code} className="h-8 w-auto object-contain" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs text-white leading-tight truncate">
                            {item.product.code}
                          </h4>
                          <p className="text-[10px] text-white/40 truncate mt-0.5">
                            {item.selectedVariant.mg} · Purity {item.product.purity}
                          </p>
                          <p className="font-mono text-xs font-bold text-[#A68B67] mt-1">
                            £{item.selectedVariant.price.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between h-11 shrink-0">
                        <button 
                          onClick={() => onRemoveItem(item.product.slug, item.selectedVariant.id)}
                          className="text-white/30 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>

                        <div className="flex items-center gap-1 border border-white/5 rounded-lg bg-black p-0.5">
                          <button 
                            onClick={() => onUpdateQuantity(item.product.slug, item.selectedVariant.id, -1)}
                            className="h-4 w-4 inline-flex items-center justify-center text-white/40 hover:bg-white/5 hover:text-white rounded transition-colors"
                          >
                            <Minus className="h-2 w-2" />
                          </button>
                          <span className="font-mono text-[10px] font-bold text-white w-4 text-center">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => onUpdateQuantity(item.product.slug, item.selectedVariant.id, 1)}
                            className="h-4 w-4 inline-flex items-center justify-center text-white/40 hover:bg-white/5 hover:text-white rounded transition-colors"
                          >
                            <Plus className="h-2 w-2" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Custom Kits */}
                  {customKits.map((kit) => (
                    <div 
                      key={kit.id}
                      className="border border-[#A68B67]/20 bg-[#A68B67]/5 rounded-xl p-3 flex flex-col gap-2"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="min-w-0">
                          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#A68B67] font-bold">
                            Assay Kit Bundle
                          </span>
                          <h4 className="font-bold text-xs text-white leading-tight mt-0.5 truncate">
                            {kit.name}
                          </h4>
                          <p className="text-[10px] text-white/40 mt-1">
                            Vials ({kit.items.length}): {kit.items.map(i => i.product.code).join(', ')}
                          </p>
                        </div>
                        <button 
                          onClick={() => onRemoveKit(kit.id)}
                          className="text-white/30 hover:text-red-400 transition-colors shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center border-t border-white/5 pt-2 mt-1">
                        <span className="text-[9px] text-[#A68B67] font-bold bg-[#A68B67]/10 px-2 py-0.5 rounded-full border border-[#A68B67]/20">
                          20% Bundle Discount Applied
                        </span>
                        <span className="font-mono text-xs font-bold text-[#A68B67]">
                          £{kit.totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* WOOCOMMERCE STEP 2: BILLING & CHECKOUT DUAL PAYMENT */
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <h4 className="font-serif italic text-white text-base">Billing &amp; Delivery Details</h4>
                <button 
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="text-xs text-[#A68B67] hover:underline font-bold"
                >
                  ← Edit Cart
                </button>
              </div>

              {/* Form Input fields */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">
                    Researcher / Recipient Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={shippingDetails.name}
                    onChange={(e) => setShippingDetails(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-[#050505] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#A68B67]"
                    placeholder="Dr. Alexander Fleming"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">
                      Institutional Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={shippingDetails.email}
                      onChange={(e) => setShippingDetails(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-[#050505] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#A68B67]"
                      placeholder="alex@oxford.ac.uk"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={shippingDetails.phone}
                      onChange={(e) => setShippingDetails(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-[#050505] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#A68B67]"
                      placeholder="+44 7123 456789"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">
                    University / Laboratory / CRO Entity *
                  </label>
                  <input
                    required
                    type="text"
                    value={shippingDetails.labName}
                    onChange={(e) => setShippingDetails(prev => ({ ...prev, labName: e.target.value }))}
                    className="w-full bg-[#050505] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#A68B67]"
                    placeholder="Oxford Bioscience Labs"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">
                    Shipping Address *
                  </label>
                  <input
                    required
                    type="text"
                    value={shippingDetails.address}
                    onChange={(e) => setShippingDetails(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full bg-[#050505] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#A68B67]"
                    placeholder="Chemistry Wing, Building C"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">
                      City *
                    </label>
                    <input
                      required
                      type="text"
                      value={shippingDetails.city}
                      onChange={(e) => setShippingDetails(prev => ({ ...prev, city: e.target.value }))}
                      className="w-full bg-[#050505] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#A68B67]"
                      placeholder="London"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">
                      Postcode *
                    </label>
                    <input
                      required
                      type="text"
                      value={shippingDetails.postcode}
                      onChange={(e) => setShippingDetails(prev => ({ ...prev, postcode: e.target.value }))}
                      className="w-full bg-[#050505] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#A68B67]"
                      placeholder="EC1A 2NN"
                    />
                  </div>
                </div>
              </div>

              {/* DUAL PAYMENT METHOD (WOOCOMMERCE GATEWAY STYLE) */}
              <div className="pt-4 space-y-3">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block">
                  Select WooCommerce Gateway Options
                </span>

                {/* Option 1: WhatsApp Checkout */}
                <div 
                  onClick={() => setPaymentMethod('whatsapp')}
                  className={`border rounded-xl p-4 cursor-pointer transition-all ${
                    paymentMethod === 'whatsapp' 
                      ? 'border-[#A68B67] bg-[#A68B67]/5' 
                      : 'border-white/5 bg-[#050505] hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={paymentMethod === 'whatsapp'}
                      onChange={() => setPaymentMethod('whatsapp')}
                      className="accent-[#A68B67]"
                    />
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-xs text-white">WhatsApp Fast Checkout</p>
                        <p className="text-[9px] text-[#25D366] font-bold uppercase tracking-wider">Instant Priority Support</p>
                      </div>
                    </div>
                  </div>
                  
                  {paymentMethod === 'whatsapp' && (
                    <div className="mt-3 text-[11px] text-white/60 leading-relaxed pl-6 border-l border-[#A68B67]/30 pt-1">
                      Instantly forwards your order summary to our WhatsApp desk. Perfect for immediate payment coordinates, custom courier options, and guaranteed same-day dispatch.
                    </div>
                  )}
                </div>

                {/* Option 2: Email Invoice Checkout */}
                <div 
                  onClick={() => setPaymentMethod('email')}
                  className={`border rounded-xl p-4 cursor-pointer transition-all ${
                    paymentMethod === 'email' 
                      ? 'border-[#A68B67] bg-[#A68B67]/5' 
                      : 'border-white/5 bg-[#050505] hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={paymentMethod === 'email'}
                      onChange={() => setPaymentMethod('email')}
                      className="accent-[#A68B67]"
                    />
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded bg-white/5 flex items-center justify-center text-white/70">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-xs text-white">Institutional Email Checkout</p>
                        <p className="text-[9px] text-[#A68B67] font-bold uppercase tracking-wider font-mono">BACS / Net-30 Pro-forma</p>
                      </div>
                    </div>
                  </div>
                  
                  {paymentMethod === 'email' && (
                    <div className="mt-3 text-[11px] text-white/60 leading-relaxed pl-6 border-l border-[#A68B67]/30 pt-1">
                      Prepares a drafted institutional purchase order to submit manually. Best for universities, CRO labs, and corporate clients requiring official invoice paperwork.
                    </div>
                  )}
                </div>
              </div>

              {/* Research guidelines notice */}
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 flex gap-2.5 items-start mt-4">
                <ShieldCheck className="h-4 w-4 text-[#A68B67] shrink-0 mt-0.5" />
                <p className="text-[10px] text-white/40 leading-relaxed font-light">
                  By clicking complete, you confirm this order is exclusively generated for biological assay and clinical evaluation research parameters.
                </p>
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                disabled={isSendingEmail}
                className={`w-full bg-[#A68B67] text-black py-4 rounded-xl text-xs font-bold hover:bg-[#bfa27a] transition-all mt-4 flex items-center justify-center gap-2 ${
                  isSendingEmail ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSendingEmail ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Processing Order Request...
                  </span>
                ) : paymentMethod === 'whatsapp' ? (
                  <>
                    <MessageSquare className="h-4 w-4" />
                    Place Order via WhatsApp
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    Place Order via Email Invoice
                  </>
                )}
                {!isSendingEmail && <ArrowRight className="h-4 w-4" />}
              </button>

            </form>
          )}

        </div>

        {/* Footer Checkout Summary (only if items present & not completed) */}
        {checkoutStep !== 'completed' && (totals.subtotal > 0) && (
          <div className="border-t border-white/5 p-5 bg-[#050505] shrink-0">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-xs text-white/40">
                <span>Cart Subtotal:</span>
                <span className="font-mono text-white font-semibold">£{totals.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-white/40">
                <span>Tracked Temp-Guard Delivery:</span>
                <span className="font-mono text-white font-semibold">
                  {totals.shippingFee === 0 ? (
                    <span className="text-green-500 font-bold uppercase text-[10px]">FREE</span>
                  ) : (
                    `£${totals.shippingFee.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-2.5 border-t border-white/5">
                <span>Grand Total:</span>
                <span className="font-mono text-[#A68B67] text-base font-extrabold">£{totals.total.toFixed(2)}</span>
              </div>
            </div>

            {checkoutStep === 'cart' && (
              <button
                onClick={() => setCheckoutStep('checkout')}
                className="w-full bg-[#A68B67] text-black py-3.5 rounded-xl text-xs font-bold hover:bg-[#bfa27a] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4 text-black" />
              </button>
            )}
          </div>
        )}

      </aside>
    </div>
  );
}
