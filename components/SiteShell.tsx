'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  ShoppingBag,
  Search,
  Menu,
  ChevronDown,
  Truck,
  MapPin,
  Clock,
  Lock,
  Phone,
  Mail,
} from 'lucide-react';
import { CATEGORIES } from '@/lib/data';
import { SiteIcon } from '@/components/SiteIcon';
import CartDrawer from '@/components/CartDrawer';
import { useStore } from '@/components/StoreProvider';

const getCategoryUrl = (cat: string) =>
  cat === 'All Peptides' ? '/products' : `/products?category=${encodeURIComponent(cat)}`;

function HeaderSearchInput() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlSearchQuery = pathname === '/products' ? (searchParams.get('q') ?? '') : '';
  const [searchInput, setSearchInput] = useState(urlSearchQuery);

  useEffect(() => {
    setSearchInput(urlSearchQuery);
  }, [urlSearchQuery]);

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    const params = new URLSearchParams(pathname === '/products' ? searchParams.toString() : '');
    if (value.trim()) {
      params.set('q', value);
    } else {
      params.delete('q');
    }
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : '/products');
  };

  return (
    <div className="relative hidden md:flex items-center">
      <input
        type="text"
        placeholder="Search compounds..."
        value={searchInput}
        onChange={(e) => handleSearchChange(e.target.value)}
        className="h-9 w-40 lg:w-52 text-xs font-semibold rounded-full border border-white/20 bg-white/10 pl-9 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 focus:w-60 transition-all placeholder:text-slate-300"
      />
      <Search className="absolute left-3.5 h-3.5 w-3.5 text-teal-300 pointer-events-none" />
    </div>
  );
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    cartOpen,
    setCartOpen,
    cartItems,
    customKits,
    totalCartCount,
    updateQuantity,
    removeItem,
    removeKit,
    clearCart,
  } = useStore();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-cobalt selection:text-white flex flex-col font-sans">
      {/* 1. TOP ANNOUNCEMENT MARQUEE BAR */}
      <div className="relative bg-teal-600 text-white overflow-hidden select-none z-50 border-b border-teal-700/20">
        <div className="flex h-9 items-center overflow-hidden">
          <div className="flex w-max animate-marquee whitespace-nowrap text-[11.5px] font-semibold tracking-widest uppercase">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
                <span className="flex items-center">
                  <span>Free UK shipping over £50</span>
                  <span className="mx-6 h-1 w-1 rounded-full bg-white/40" />
                </span>
                <span className="flex items-center">
                  <span>Bundle discount — up to 20% off</span>
                  <span className="mx-6 h-1 w-1 rounded-full bg-white/40" />
                </span>
                <span className="flex items-center">
                  <span>99%+ HPLC purity · batch COA</span>
                  <span className="mx-6 h-1 w-1 rounded-full bg-white/40" />
                </span>
                <span className="flex items-center">
                  <span>Same-day dispatch, Mon–Fri</span>
                  <span className="mx-6 h-1 w-1 rounded-full bg-white/40" />
                </span>
                <span className="flex items-center">
                  <span>All compounds in stock</span>
                  <span className="mx-6 h-1 w-1 rounded-full bg-white/40" />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-10 bg-gradient-to-r from-teal-600 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-16 bg-gradient-to-l from-teal-600 to-transparent" />
      </div>

      {/* 2. NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 border-b-2 border-teal-500/40 bg-[#0B2538] text-white shadow-md transition-all duration-200">
        <div className="container-edge max-w-7xl mx-auto h-[64px] flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="group flex items-center gap-3 select-none cursor-pointer focus:outline-none"
            >
              <div className="rounded-lg bg-white/10 p-1 ring-1 ring-white/15">
                <SiteIcon className="h-8 w-8 text-teal-400 group-hover:scale-105 transition-transform duration-200" />
              </div>
              <div className="flex flex-col text-left">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl sm:text-2xl font-serif italic text-white tracking-tighter">
                    Alluvi<span className="text-teal-400 font-serif italic font-bold">Retat</span>
                  </span>
                  <span className="text-[10px] text-teal-200 font-bold bg-teal-500/20 px-1.5 py-0.5 rounded leading-none border border-teal-400/30">
                    EST 2012
                  </span>
                </div>
                <span className="text-[9px] text-teal-300/90 tracking-[0.18em] uppercase leading-none font-semibold mt-0.5 group-hover:text-teal-200 transition-colors">
                  Alluvi Healthcare · Alluvi Retatrutide UK
                </span>
              </div>
            </Link>
            <span className="hidden xl:block h-5 w-px bg-white/15" />

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                href="/"
                className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                  pathname === '/'
                    ? 'text-white bg-teal-600 shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Home
              </Link>

              {/* PRODUCTS DROPDOWN */}
              <div className="relative group">
                <Link
                  href="/products"
                  className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer flex items-center gap-1 ${
                    pathname.startsWith('/products')
                      ? 'text-white bg-teal-600 shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Products
                  <ChevronDown className="h-3 w-3 opacity-70" />
                </Link>
                <div className="absolute top-full left-0 pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-[#0F3047] border border-teal-500/30 rounded-xl shadow-xl py-2 overflow-hidden flex flex-col">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat}
                        href={getCategoryUrl(cat)}
                        className="px-4 py-2 text-left text-[12px] font-semibold text-slate-200 hover:bg-teal-600 hover:text-white transition-colors cursor-pointer"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/about"
                className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                  pathname === '/about'
                    ? 'text-white bg-teal-600 shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                About
              </Link>
              <Link
                href="/contact"
                className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                  pathname === '/contact'
                    ? 'text-white bg-teal-600 shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Contact
              </Link>
              <Link
                href="/coa"
                className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                  pathname === '/coa'
                    ? 'text-white bg-teal-600 shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                COA
              </Link>
              <button
                type="button"
                onClick={() => {
                  if (totalCartCount > 0) {
                    setCartOpen(true);
                  } else {
                    router.push('/products');
                  }
                }}
                className="ml-2 bg-teal-500 hover:bg-teal-400 text-slate-950 text-[12px] font-extrabold px-3.5 py-1.5 rounded-xl transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                Order Now
              </button>
            </nav>
          </div>

          {/* Action triggers */}
          <div className="flex items-center gap-2">
            <Suspense fallback={null}>
              <HeaderSearchInput />
            </Suspense>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
              className="relative inline-flex h-9 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-white hover:bg-white/20 transition-colors cursor-pointer select-none"
            >
              <ShoppingBag className="h-[15px] w-[15px] text-teal-300" />
              <span className="hidden sm:inline text-[13px] font-semibold">Cart</span>

              {totalCartCount > 0 ? (
                <span className="h-5 w-5 bg-teal-400 text-slate-950 rounded-full text-[10px] font-extrabold inline-flex items-center justify-center">
                  {totalCartCount}
                </span>
              ) : (
                <span className="text-[11px] text-teal-200 font-bold">0</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/15 bg-[#081C2B] px-5 py-4 space-y-2.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-100 border-b border-white/10 hover:text-teal-300"
            >
              Home
            </Link>
            <div className="py-2 border-b border-white/10">
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-white mb-2 hover:text-teal-300"
              >
                Products
              </Link>
              <div className="pl-4 space-y-2 border-l-2 border-teal-500/50">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    href={getCategoryUrl(cat)}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-left py-1 text-[13px] font-medium text-slate-300 hover:text-teal-300"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-100 border-b border-white/10 hover:text-teal-300"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-100 border-b border-white/10 hover:text-teal-300"
            >
              Contact Support
            </Link>
            <Link
              href="/coa"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-100 border-b border-white/10 hover:text-teal-300"
            >
              COA
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (totalCartCount > 0) {
                  setCartOpen(true);
                } else {
                  router.push('/products');
                }
              }}
              className="block w-full text-center py-2.5 text-xs font-extrabold bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-xl cursor-pointer"
            >
              Order Now
            </button>
          </div>
        )}
      </header>

      {/* 3. ROUTE CONTENT */}
      <main className="flex-1">{children}</main>

      {/* 4. COMPACT STRONG-COLOR FOOTER WITH LEGAL PAGES & KEY DETAILS */}
      <footer className="border-t-4 border-teal-500 bg-[#0B2538] text-white py-6 mt-auto">
        <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-5 pb-4 border-b border-white/15">
            {/* Column 1: Brand, Facility & Dispatch Info */}
            <div className="col-span-2 lg:col-span-4 space-y-2">
              <Link href="/" className="inline-flex items-baseline gap-2 focus:outline-none">
                <span className="text-lg font-sans font-extrabold text-white tracking-tighter">
                  Alluvi<span className="text-teal-400">Retat</span>
                </span>
                <span className="text-[9px] text-teal-300/90 uppercase tracking-[0.16em] font-bold">
                  Alluvi Healthcare · Alluvi Retatrutide UK
                </span>
              </Link>
              <p className="text-[11px] text-slate-300 leading-snug max-w-sm">
                UK supplier of ≥99% HPLC-verified lyophilised peptides &amp; analytical research reagents with batch COAs.
              </p>
              <div className="flex flex-col gap-1 pt-0.5 text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-teal-400 shrink-0" />
                  London Science Cluster, EC1A, United Kingdom
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3 w-3 text-teal-400 shrink-0" />
                  Same-day UK dispatch before 15:00 GMT · Free over £50
                </span>
              </div>
            </div>

            {/* Column 2: Shop & Lab Tools */}
            <div className="col-span-1 lg:col-span-2">
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-teal-300 mb-2">
                Shop &amp; Tools
              </h4>
              <ul className="space-y-1 text-xs text-slate-200 font-medium">
                <li><Link href="/products" className="hover:text-teal-300 transition-colors">All Compounds</Link></li>
                <li><Link href="/kit-builder" className="hover:text-teal-300 transition-colors">Custom Kit Builder</Link></li>
                <li><Link href="/calculator" className="hover:text-teal-300 transition-colors">Peptide Calculator</Link></li>
                <li><Link href="/coa" className="hover:text-teal-300 transition-colors">Batch COAs</Link></li>
                <li><Link href="/faqs" className="hover:text-teal-300 transition-colors">FAQs</Link></li>
              </ul>
            </div>

            {/* Column 3: Legal Pages */}
            <div className="col-span-1 lg:col-span-3">
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-teal-300 mb-2">
                Legal &amp; Policies
              </h4>
              <ul className="space-y-1 text-xs text-slate-200 font-medium">
                <li><Link href="/terms" className="hover:text-teal-300 transition-colors">Terms &amp; Conditions</Link></li>
                <li><Link href="/privacy" className="hover:text-teal-300 transition-colors">Privacy Policy (UK GDPR)</Link></li>
                <li><Link href="/shipping-returns" className="hover:text-teal-300 transition-colors">Shipping &amp; Returns Policy</Link></li>
                <li><Link href="/compliance" className="hover:text-teal-300 transition-colors">Research Use Disclaimer</Link></li>
                <li><Link href="/cookies" className="hover:text-teal-300 transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>

            {/* Column 4: Direct Support, Hours & Links */}
            <div className="col-span-2 lg:col-span-3 space-y-1.5">
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-teal-300 mb-2">
                Support &amp; Orders
              </h4>
              <div className="space-y-1 text-xs text-slate-200 font-medium">
                <a
                  href="https://wa.me/447456042074"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-teal-300 hover:text-white font-mono font-bold transition-colors"
                >
                  <Phone className="h-3 w-3 shrink-0" />
                  +44 7456 042074 (WhatsApp)
                </a>
                <a
                  href="mailto:info@alluviretat.uk"
                  className="flex items-center gap-1.5 hover:text-teal-300 transition-colors"
                >
                  <Mail className="h-3 w-3 text-teal-400 shrink-0" />
                  info@alluviretat.uk
                </a>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                  <Clock className="h-3 w-3 text-teal-400 shrink-0" />
                  Mon–Fri, 08:00–18:00 GMT
                </div>
                <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-300">
                  <Link href="/about" className="hover:text-teal-300 underline-offset-2 hover:underline">About Us</Link>
                  <span className="text-white/25">·</span>
                  <Link href="/blog" className="hover:text-teal-300 underline-offset-2 hover:underline">Blog</Link>
                  <span className="text-white/25">·</span>
                  <Link href="/contact" className="hover:text-teal-300 underline-offset-2 hover:underline">Contact Desk</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] text-slate-300">
            <div className="text-center md:text-left">
              © {new Date().getFullYear()} Alluvi Healthcare UK. Strictly for laboratory &amp; in-vitro research use only — not for human consumption.
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] font-mono uppercase tracking-wider text-teal-200/90 font-bold shrink-0">
              <span className="inline-flex items-center gap-1">
                <Lock className="h-3 w-3 text-teal-400" />
                256-Bit SSL
              </span>
              <span className="text-white/25">|</span>
              <span>BACS · Faster Payments · Net-30</span>
              <span className="text-white/25">|</span>
              <span>Royal Mail 24 &amp; DPD</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 5. SHOPPING CART SIDEBAR DRAWER */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        customKits={customKits}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onRemoveKit={removeKit}
        onClearCart={clearCart}
      />

      {/* 6. FLOATING ROUND WHATSAPP LIVE CHAT BUTTON */}
      <a
        href="https://wa.me/447456042074"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp +44 7456 042074"
        title="WhatsApp: +44 7456 042074"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg shadow-black/25 hover:shadow-xl transition-all duration-200 hover:scale-110 ring-2 ring-white/80"
      >
        <svg className="h-8 w-8 fill-white" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.352.615 4.647 1.784 6.671L2.667 29.333l6.83-1.79A13.27 13.27 0 0016.004 29.333c7.363 0 13.33-5.97 13.33-13.333S23.367 2.667 16.004 2.667zm0 24.42c-2.008 0-3.975-.54-5.689-1.56l-.408-.242-4.053 1.063 1.082-3.952-.266-.423a11.033 11.033 0 01-1.694-5.973c0-6.113 4.974-11.087 11.092-11.087 2.963 0 5.747 1.155 7.84 3.25a11.015 11.015 0 013.246 7.837c0 6.114-4.976 11.087-11.15 11.087zm6.08-8.303c-.333-.167-1.973-.973-2.279-1.084-.306-.111-.528-.167-.75.167-.222.333-.861 1.084-1.056 1.306-.194.222-.389.25-.722.083-.333-.167-1.408-.519-2.681-1.655-.991-.884-1.66-1.976-1.855-2.31-.194-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.65-.546-.562-.75-.573-.194-.01-.417-.012-.639-.012-.222 0-.583.083-.889.417-.306.333-1.167 1.14-1.167 2.779s1.195 3.223 1.362 3.445c.167.222 2.352 3.59 5.696 5.035.796.344 1.417.549 1.901.702.799.254 1.526.218 2.101.132.641-.096 1.973-.806 2.251-1.584.278-.778.278-1.445.194-1.584-.083-.139-.306-.222-.639-.389z" />
        </svg>
      </a>
    </div>
  );
}
