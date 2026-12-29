'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Truck,
  Zap,
  Award,
  ArrowRight,
  Star,
  ShoppingBag,
  Landmark,
  Mail,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, FAQS } from '@/lib/data';
import { useStore } from '@/components/StoreProvider';
import HeroSlider from '@/components/HeroSlider';
import BrandMarquee from '@/components/BrandMarquee';
import TrustpilotRevSlider from '@/components/TrustpilotRevSlider';

export default function HomeView() {
  const { directAddToCart } = useStore();
  const [homeFaqIndex, setHomeFaqIndex] = useState<number | null>(0);
  const [wholesaleEmail, setWholesaleEmail] = useState('');
  const [wholesaleSuccess, setWholesaleSuccess] = useState(false);
  const [wholesaleError, setWholesaleError] = useState('');
  const [isSubmittingWholesale, setIsSubmittingWholesale] = useState(false);

  const handleWholesaleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wholesaleEmail) return;
    setIsSubmittingWholesale(true);
    setWholesaleError('');
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'wholesale', data: { email: wholesaleEmail } }),
      });
      if (response.ok) {
        setWholesaleSuccess(true);
        setWholesaleEmail('');
        setTimeout(() => setWholesaleSuccess(false), 5000);
      } else {
        setWholesaleError('Unable to submit automatically. Please email info@alluviretat.uk directly.');
      }
    } catch {
      setWholesaleError('Unable to submit automatically. Please email info@alluviretat.uk directly.');
    } finally {
      setIsSubmittingWholesale(false);
    }
  };

  return (
    <>
      <HeroSlider />
      <BrandMarquee />

      {/* TRUSTED USP BAR */}
      <section className="bg-bone border-y hairline py-4 select-none overflow-hidden">
        <div className="container-edge max-w-7xl mx-auto px-4 flex justify-around gap-6 flex-wrap text-center">
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-cobalt" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink/75">
              Free priority UK delivery over £50
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-cobalt" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink/75">
              Same-Day Dispatch Before 15:00 GMT
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-cobalt" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink/75">
              Third-Party Batch Certified (COA)
            </span>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-12 sm:py-20 bg-slate-50/50 border-b border-slate-200">
        <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                Highly Requested
              </span>
              <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-3xl sm:text-4xl mt-4">
                Featured products
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline cursor-pointer"
            >
              Full Catalogue
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {PRODUCTS.slice(0, 8).map((product) => (
              <div
                key={product.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-teal-500/30 hover:shadow-lg transition-all duration-300"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-square overflow-hidden bg-slate-50 border-b border-slate-100 flex items-center justify-center p-6"
                >
                  <img
                    referrerPolicy="no-referrer"
                    src={product.img}
                    alt={product.code}
                    loading="lazy"
                    className="h-32 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 font-mono text-[9px] font-bold uppercase text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded shadow-sm">
                    Purity {product.purity}
                  </span>
                </Link>

                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="block font-sans font-extrabold text-[14px] text-slate-900 hover:text-teal-700 leading-tight truncate transition-colors"
                    >
                      {product.code}
                    </Link>
                    <p className="text-[11px] text-slate-500 truncate mt-1 font-medium">
                      {product.name}
                    </p>

                    <div className="flex items-center gap-1 mt-2">
                      <div className="flex gap-[0.5px]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-teal-500 text-teal-500" />
                        ))}
                      </div>
                      <span className="text-[10px] font-semibold text-slate-700">
                        {product.rating}
                      </span>
                      <span className="text-[9px] text-slate-400 font-medium">
                        ({product.reviewsCount})
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="leading-none">
                        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">
                          Price
                        </span>
                        <span className="font-bold text-sm text-slate-900 font-mono">
                          £{product.price.toFixed(2)}
                        </span>
                      </div>
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-xs text-teal-600 hover:text-teal-700 hover:underline cursor-pointer font-bold"
                      >
                        Details
                      </Link>
                    </div>

                    <button
                      type="button"
                      onClick={() => directAddToCart(product)}
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold py-2 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="h-3 w-3 text-white" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KIT BUILDER AD BANNER PANEL */}
      <section className="bg-white border-b border-slate-200/60 py-16 lg:py-24 relative overflow-hidden">
        <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm relative z-10">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3 py-1 rounded-full font-bold border border-teal-100">
                Assay Bundle Special
              </span>
              <h2 className="font-extrabold text-slate-900 tracking-tight text-3xl sm:text-4xl">
                Build your own customized research kit.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
                Pick any 5 or 10 compounds. Your discount applies instantly inside the builder — the more you assemble, the larger your discount threshold.
              </p>

              <div className="flex gap-3 max-w-sm pt-2">
                <div className="flex-1 bg-white p-3.5 rounded-xl border border-slate-200 text-center">
                  <p className="text-2xl font-extrabold text-slate-900 font-mono">15%</p>
                  <p className="text-[10px] text-slate-500 mt-1 uppercase font-semibold">Any 5 compounds</p>
                </div>
                <div className="flex-1 bg-teal-50/50 p-3.5 rounded-xl border border-teal-200 text-center">
                  <p className="text-2xl font-extrabold text-teal-700 font-mono">20%</p>
                  <p className="text-[10px] text-teal-800 mt-1 uppercase font-bold">Any 10 compounds</p>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  href="/kit-builder"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 text-white px-6 py-3.5 text-xs font-bold hover:bg-teal-700 transition-all cursor-pointer shadow-md"
                >
                  Start Building
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center">
              <div className="h-64 w-64 rounded-full bg-gradient-to-tr from-teal-500/10 to-transparent absolute blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              <img
                referrerPolicy="no-referrer"
                src="https://api.ukpeptides.com/static/private-1782004036657-1782004036657-hf_20260621_004519_989e2974-f8ae-4533-9e24-ef2ff55e0214.webp"
                alt="Mix compounds bundle"
                className="max-h-[220px] w-auto object-contain drop-shadow-md z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHOLESALE INSTITUTIONAL CARD */}
      <section className="py-12 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200 text-slate-800 overflow-hidden p-6 sm:p-12 relative shadow-sm">
            <div className="absolute right-0 bottom-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100 text-xs font-bold">
                  <Landmark className="h-4 w-4" />
                  University &amp; CRO Bulk Procurement
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  Wholesale, contract research &amp; custom synthesis.
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
                  Net-30 payment terms, heavily tiered volume pricing, and dedicated customer advisors are provided for certified universities, registered labs, and clinical organizations within the UK and EU. Custom synthesis is available from 50 mg to 100 g.
                </p>
              </div>

              <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-inner">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 text-slate-800">
                  <Mail className="h-4 w-4 text-teal-600" />
                  Request a Laboratory Quote
                </h3>

                <form onSubmit={handleWholesaleSubmit} className="space-y-3">
                  <input
                    required
                    type="email"
                    value={wholesaleEmail}
                    onChange={(e) => setWholesaleEmail(e.target.value)}
                    placeholder="academics@university.ac.uk"
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-600 font-semibold"
                  />
                  <button
                    type="submit"
                    disabled={isSubmittingWholesale}
                    className={`w-full bg-teal-600 text-white py-3 rounded-xl text-xs font-bold hover:bg-teal-700 transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                      isSubmittingWholesale ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmittingWholesale ? 'Requesting Quote Info...' : 'Request Net-30 Quote Information'}
                  </button>
                </form>

                {wholesaleSuccess && (
                  <div className="mt-3 bg-teal-50 text-teal-800 border border-teal-200 py-2 px-3 rounded-xl text-[11px] font-semibold text-center">
                    ✓ Inquiry submitted. A lab contract representative will respond within 1 business day.
                  </div>
                )}

                {wholesaleError && (
                  <div className="mt-3 bg-red-50 text-red-700 border border-red-200 py-2 px-3 rounded-xl text-[11px] font-semibold text-center">
                    {wholesaleError}
                  </div>
                )}

                <p className="text-[10px] text-slate-500 text-center mt-3">
                  Alternatively, reach us directly via{' '}
                  <a href="mailto:info@alluviretat.uk" className="text-slate-800 font-bold underline">
                    info@alluviretat.uk
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTPILOT REAL-TIME REV SLIDER (10 REVIEWS) */}
      <TrustpilotRevSlider />

      {/* SEO EDITORIAL OVERVIEW: ALLUVI RETATRUTIDE & ALLUVI HEALTHCARE UK */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="container-edge max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
              Alluvi Healthcare · Alluvi Retatrutide UK
            </p>
            <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl sm:text-3xl mt-2">
              Laboratory-Verified Alluvi Retatrutide &amp; Alluvi Healthcare Research Supply
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4 text-sm text-slate-700 leading-relaxed font-medium">
            <p>
              <strong className="text-slate-900">Alluvi Healthcare</strong> is a dedicated UK supplier of laboratory-grade peptide reagents, specialising in independently verified{' '}
              <strong className="text-slate-900">Alluvi Retatrutide</strong> formulations for qualified academic, clinical, and analytical research institutions. Every vacuum-sealed lyophilised batch across our{' '}
              <Link href="/products" className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900">
                UK peptide catalogue
              </Link>
              —including our flagship{' '}
              <Link href="/products/alluvi-retatrutide-40mg" className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900">
                Alluvi Retatrutide 40mg
              </Link>{' '}
              vial and research pen presentations—undergoes third-party HPLC and mass spectrometry verification targeting ≥99% purity, reflecting analytical standards championed by the{' '}
              <a
                href="https://www.rsc.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900"
              >
                Royal Society of Chemistry
              </a>
              . Full batch{' '}
              <Link href="/coa" className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900">
                Certificates of Analysis (COA)
              </Link>{' '}
              are published before cold-chain dispatch from our London Science Cluster facility, ensuring traceable quality for reproducible in-vitro studies.
            </p>

            <p>
              Landmark metabolic findings published in the{' '}
              <a
                href="https://www.nejm.org/doi/full/10.1056/NEJMoa2301972"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900"
              >
                New England Journal of Medicine
              </a>{' '}
              have accelerated UK laboratory investigation into triple-receptor agonists engaging GIP, GLP-1, and glucagon pathways. Supporting scientific teams aligned with modern research frameworks highlighted by{' '}
              <a
                href="https://www.ukri.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900"
              >
                UK Research and Innovation
              </a>
              , <strong className="text-slate-900">Alluvi Healthcare</strong> complements every{' '}
              <strong className="text-slate-900">Alluvi Retatrutide</strong> reference supply with an interactive{' '}
              <Link href="/calculator" className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900">
                peptide reconstitution calculator
              </Link>
              , custom kit builder, and same-day tracked UK dispatch before 15:00 GMT. From individual vials to institutional bundles, UK researchers trust{' '}
              <strong className="text-slate-900">Alluvi Healthcare</strong> for dependable{' '}
              <strong className="text-slate-900">Alluvi Retatrutide</strong> purity, temperature-controlled shipping, and responsive local technical support.
            </p>
          </div>
        </div>
      </section>

      {/* HOMEPAGE FAQ ACCORDION SECTION */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="container-edge max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center text-center mb-10">
            <p className="text-xs font-semibold text-teal-700 tracking-wide">
              Purity, Dispatch &amp; Compliance
            </p>
            <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-3xl sm:text-4xl mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden mx-auto text-center">
            {FAQS.slice(0, 5).map((faq, index) => {
              const isOpen = homeFaqIndex === index;
              const panelId = `home-faq-panel-${index}`;
              return (
                <div key={index} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setHomeFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="relative w-full flex items-center justify-center px-12 py-5 text-center hover:bg-slate-50/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900 text-center">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`absolute right-5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-teal-600' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 sm:px-10 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium text-center">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex justify-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline cursor-pointer whitespace-nowrap"
            >
              View all FAQs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* IMPORTANT COMPLIANCE DISCLAIMER */}
      <section className="bg-bone py-10 border-b hairline">
        <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink font-bold">
            Important Chemical Research Notice
          </p>
          <p className="text-[11px] leading-relaxed text-graphite/70">
            Not for human consumption. Products listed by Alluvi Healthcare are supplied exclusively for analytical in-vitro laboratory research and educational study variables. They are not intended to diagnose, treat, prevent, or cure any disease.
          </p>
          <p className="text-[11px] leading-relaxed text-graphite/70">
            By completing any purchase, you verify that you are a qualified scientific professional in accordance with all applicable UK and international biological regulations.
          </p>
        </div>
      </section>
    </>
  );
}
