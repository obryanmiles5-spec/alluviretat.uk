"use client";
import React, { useState, useMemo, useEffect } from 'react';
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
  useSearchParams,
} from 'react-router-dom';
import { Product, Variant, CartItem } from './types';
import { PRODUCTS, CATEGORIES, ARTICLES, FAQS } from './data';
import PeptideCalculator from './components/PeptideCalculator';
import KitBuilder from './components/KitBuilder';
import CartDrawer from './components/CartDrawer';
import ProductDetailPage from './components/ProductDetailPage';
import ArticleDetailPage from './components/ArticleDetailPage';
import { SiteIcon } from './components/SiteIcon';
import HeroSlider from './components/HeroSlider';
import BrandMarquee from './components/BrandMarquee';
import CoaPage from './components/CoaPage';
import LegalPage from './components/LegalPage';
import TrustpilotRevSlider from './components/TrustpilotRevSlider';
import { 
  ShoppingBag, Search, Menu, FlaskConical, Award, ShieldCheck, 
  Truck, Zap, Star, ChevronDown, Check, ArrowRight, Mail, 
  BookOpen, HelpCircle, Building2, Smartphone, Globe, RefreshCcw, Landmark, X, Sparkles,
  MapPin, Clock, Lock, Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customKits, setCustomKits] = useState<{ name: string; items: { product: Product; variant: Variant }[]; totalPrice: number; id: string }[]>([]);
  
  // URL-driven catalog filters (?category=...&q=...)
  const rawCategory = searchParams.get('category');
  const selectedCategory = rawCategory && CATEGORIES.includes(rawCategory) ? rawCategory : 'All Peptides';
  const urlSearchQuery = location.pathname === '/products' ? (searchParams.get('q') ?? '') : '';
  const [searchInput, setSearchInput] = useState(urlSearchQuery);

  // Sync header search input when navigating with Back/Forward or direct link
  useEffect(() => {
    setSearchInput(urlSearchQuery);
  }, [urlSearchQuery]);

  // Scroll to top, close mobile menu, and update document title + SEO meta tags on route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);

    const path = location.pathname;
    let pageTitle = 'Alluvi Retatrutide UK | Alluvi Healthcare Research Peptides';
    let pageDescription =
      'Shop laboratory-verified Alluvi Retatrutide and Alluvi Healthcare research peptides in the UK. 99%+ HPLC purity, batch COAs, and same-day UK dispatch.';

    if (path === '/') {
      pageTitle = 'Alluvi Retatrutide UK | Alluvi Healthcare Research Peptides';
      pageDescription =
        'Shop laboratory-verified Alluvi Retatrutide and Alluvi Healthcare research peptides in the UK. 99%+ HPLC purity, batch COAs, and same-day UK dispatch.';
    } else if (path === '/products') {
      pageTitle =
        selectedCategory !== 'All Peptides'
          ? `${selectedCategory} | Alluvi Healthcare UK`
          : 'Alluvi Retatrutide & Research Peptide Catalog | Alluvi Healthcare UK';
      pageDescription =
        'Browse UK research peptides from Alluvi Healthcare including Alluvi Retatrutide 40mg, 20mg pens, and multi-vial bundles with independent HPLC COAs.';
    } else if (path.startsWith('/products/')) {
      const slug = decodeURIComponent(path.replace('/products/', ''));
      const matched = PRODUCTS.find(p => p.slug === slug);
      pageTitle = matched
        ? `${matched.code} UK | Alluvi Healthcare`
        : 'Compound Not Found | Alluvi Healthcare';
      pageDescription = matched
        ? `${matched.name} supplied by Alluvi Healthcare UK. Independently HPLC-tested research compound with same-day UK cold-chain dispatch.`
        : pageDescription;
    } else if (path === '/kit-builder') {
      pageTitle = 'Custom Assay Kit Builder | Alluvi Healthcare UK';
    } else if (path === '/calculator') {
      pageTitle = 'Peptide Reconstitution Calculator | Alluvi Healthcare UK';
    } else if (path === '/coa') {
      pageTitle = 'Alluvi Retatrutide Certificates of Analysis (COA) | Alluvi Healthcare';
      pageDescription =
        'Verify independent third-party HPLC and Mass Spectrometry batch Certificates of Analysis for Alluvi Retatrutide and Alluvi Healthcare compounds.';
    } else if (path === '/about') {
      pageTitle = 'About Alluvi Healthcare | Alluvi Retatrutide UK';
    } else if (path === '/faqs') {
      pageTitle = 'Alluvi Retatrutide & Alluvi Healthcare FAQs | UK';
    } else if (path === '/blog') {
      pageTitle = 'Research Blog | Alluvi Healthcare UK';
    } else if (path.startsWith('/blog/')) {
      const slug = decodeURIComponent(path.replace('/blog/', ''));
      const matched = ARTICLES.find(a => a.slug === slug);
      pageTitle = matched ? `${matched.title} | Alluvi Healthcare` : 'Article Not Found | Alluvi Healthcare';
    } else if (path === '/contact') {
      pageTitle = 'Contact Alluvi Healthcare UK | +44 7456 042074';
    } else if (path === '/terms') {
      pageTitle = 'Terms & Conditions | Alluvi Healthcare UK';
    } else if (path === '/privacy') {
      pageTitle = 'Privacy Policy (UK GDPR) | Alluvi Healthcare';
    } else if (path === '/shipping-returns') {
      pageTitle = 'UK Shipping & Returns Policy | Alluvi Healthcare';
    } else if (path === '/compliance') {
      pageTitle = 'Research Disclaimer & Compliance | Alluvi Healthcare';
    } else if (path === '/cookies') {
      pageTitle = 'Cookie Policy | Alluvi Healthcare UK';
    } else {
      pageTitle = 'Page Not Found | Alluvi Healthcare';
    }

    document.title = pageTitle;

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', 'content', pageDescription);
    setMeta('meta[property="og:title"]', 'content', pageTitle);
    setMeta('meta[property="og:description"]', 'content', pageDescription);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', pageTitle);
    setMeta('meta[name="twitter:description"]', 'content', pageDescription);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    setMeta('link[hreflang="en-gb"]', 'href', canonicalUrl);
    setMeta('link[hreflang="x-default"]', 'href', canonicalUrl);
  }, [location.pathname, selectedCategory]);

  // Helper for category route URLs
  const getCategoryUrl = (cat: string) =>
    cat === 'All Peptides' ? '/products' : `/products?category=${encodeURIComponent(cat)}`;

  // Accordion & form states
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [homeFaqIndex, setHomeFaqIndex] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wholesaleEmail, setWholesaleEmail] = useState('');
  const [wholesaleSuccess, setWholesaleSuccess] = useState(false);
  const [isSubmittingWholesale, setIsSubmittingWholesale] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  // Direct Add to Cart (WooCommerce style)
  const handleDirectAddToCart = (product: Product) => {
    const defaultVariant = product.variants && product.variants.length > 0 
      ? product.variants[0] 
      : { id: `default-${product.slug}`, mg: product.mg, price: product.price };
    
    // Check if variant has real structure
    handleAddToCart(product, defaultVariant, 1);
    setCartOpen(true);
  };

  // Cart operations
  const handleAddToCart = (product: Product, variant: Variant, qty: number) => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(item => 
        item.product.slug === product.slug && item.selectedVariant.id === variant.id
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + qty
        };
        return next;
      }
      return [...prev, { product, selectedVariant: variant, quantity: qty }];
    });
  };

  const handleUpdateQuantity = (productSlug: string, variantId: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.product.slug === productSlug && item.selectedVariant.id === variantId) {
          const nextQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: nextQty };
        }
        return item;
      });
    });
  };

  const handleRemoveItem = (productSlug: string, variantId: string) => {
    setCartItems(prev => prev.filter(item => 
      !(item.product.slug === productSlug && item.selectedVariant.id === variantId)
    ));
  };

  const handleAddKitToCart = (kitName: string, items: { product: Product; variant: Variant }[], price: number) => {
    const newKit = {
      name: kitName,
      items,
      totalPrice: price,
      id: `kit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    setCustomKits(prev => [...prev, newKit]);
  };

  const handleRemoveKit = (kitId: string) => {
    setCustomKits(prev => prev.filter(k => k.id !== kitId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setCustomKits([]);
  };

  // Catalog filtering logic
  const filteredProducts = useMemo(() => {
    const query = searchInput.trim().toLowerCase();
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All Peptides' || p.category === selectedCategory;
      const matchesSearch = !query ||
                            p.code.toLowerCase().includes(query) || 
                            p.name.toLowerCase().includes(query) ||
                            (p.cas && p.cas.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchInput]);

  const handleCategorySelect = (cat: string) => {
    const nextParams = new URLSearchParams(location.pathname === '/products' ? searchParams : undefined);
    if (cat === 'All Peptides') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', cat);
    }
    const qs = nextParams.toString();
    navigate(qs ? `/products?${qs}` : '/products');
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    const nextParams = new URLSearchParams(location.pathname === '/products' ? searchParams : undefined);
    if (value.trim()) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }
    const qs = nextParams.toString();
    if (location.pathname !== '/products') {
      navigate(qs ? `/products?${qs}` : '/products');
    } else {
      setSearchParams(nextParams, { replace: true });
    }
  };

  // Cart total count
  const totalCartCount = useMemo(() => {
    const regularCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
    const kitsCount = customKits.length;
    return regularCount + kitsCount;
  }, [cartItems, customKits]);

  const handleWholesaleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wholesaleEmail) return;
    setIsSubmittingWholesale(true);
    
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'wholesale',
          data: {
            email: wholesaleEmail
          }
        })
      });

      if (response.ok) {
        setWholesaleSuccess(true);
        setTimeout(() => {
          setWholesaleSuccess(false);
          setWholesaleEmail('');
        }, 5000);
      } else {
        alert('Could not submit wholesale request automatically. Please try again or email us directly.');
      }
    } catch (err) {
      console.error(err);
      alert('Could not submit wholesale request automatically. Please try again or email us directly.');
    } finally {
      setIsSubmittingWholesale(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-cobalt selection:text-white flex flex-col font-sans">
      
      {/* 1. TOP ANNOUNCEMENT MARQUEE BAR */}
      <div className="relative bg-teal-600 text-white overflow-hidden select-none z-50 border-b border-teal-700/20">
        <div className="flex h-9 items-center overflow-hidden">
          <div className="flex w-max animate-marquee whitespace-nowrap text-[11.5px] font-semibold tracking-widest uppercase">
            <div className="flex shrink-0 items-center">
              <span className="flex items-center">
                <span>Free UK shipping over £50</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
              <span className="flex items-center">
                <span>Bundle discount — up to 20% off</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
              <span className="flex items-center">
                <span>99%+ HPLC purity · batch COA</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
              <span className="flex items-center">
                <span>Same-day dispatch, Mon–Fri</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
              <span className="flex items-center">
                <span>All compounds in stock</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
            </div>
            {/* Repeated block for infinite seamless loop scroll */}
            <div className="flex shrink-0 items-center" aria-hidden="true">
              <span className="flex items-center">
                <span>Free UK shipping over £50</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
              <span className="flex items-center">
                <span>Bundle discount — up to 20% off</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
              <span className="flex items-center">
                <span>99%+ HPLC purity · batch COA</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
              <span className="flex items-center">
                <span>Same-day dispatch, Mon–Fri</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
              <span className="flex items-center">
                <span>All compounds in stock</span>
                <span className="mx-6 h-1 w-1 rounded-full bg-white/40"></span>
              </span>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-10 bg-gradient-to-r from-teal-600 to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-16 bg-gradient-to-l from-teal-600 to-transparent"></div>
      </div>

      {/* 2. NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 border-b-2 border-teal-500/40 bg-[#0B2538] text-white shadow-md transition-all duration-200">
        <div className="container-edge max-w-7xl mx-auto h-[64px] flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <Link 
              to="/"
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
            <span className="hidden xl:block h-5 w-px bg-white/15"></span>
            
            
            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link 
                to="/"
                className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                  location.pathname === '/'
                    ? 'text-white bg-teal-600 shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Home
              </Link>
              
              {/* PRODUCTS DROPDOWN */}
              <div className="relative group">
                <Link 
                  to="/products"
                  className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer flex items-center gap-1 ${
                    location.pathname.startsWith('/products')
                      ? 'text-white bg-teal-600 shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Products
                  <ChevronDown className="h-3 w-3 opacity-70" />
                </Link>
                <div className="absolute top-full left-0 pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-[#0F3047] border border-teal-500/30 rounded-xl shadow-xl py-2 overflow-hidden flex flex-col">
                    {CATEGORIES.map(cat => (
                      <Link
                        key={cat}
                        to={getCategoryUrl(cat)}
                        className="px-4 py-2 text-left text-[12px] font-semibold text-slate-200 hover:bg-teal-600 hover:text-white transition-colors cursor-pointer"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link 
                to="/about"
                className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                  location.pathname === '/about'
                    ? 'text-white bg-teal-600 shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                About
              </Link>
              <Link 
                to="/contact"
                className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                  location.pathname === '/contact'
                    ? 'text-white bg-teal-600 shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Contact
              </Link>
              <Link 
                to="/coa"
                className={`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                  location.pathname === '/coa'
                    ? 'text-white bg-teal-600 shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                COA
              </Link>
              <button 
                onClick={() => {
                  if (totalCartCount > 0) {
                    setCartOpen(true);
                  } else {
                    navigate('/products');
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
            
            {/* Search Input Bar (Desktop expandable) */}
            <div className="relative hidden md:flex items-center">
              <input
                type="text"
                placeholder="Search compounds..."
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="h-9 w-40 lg:w-52 text-xs font-semibold rounded-full border border-white/20 bg-white/10 pl-9 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-teal-400 focus:w-60 transition-all placeholder:text-slate-300"
              />
              <Search className="absolute left-3.5 h-3.5 w-3.5 text-teal-300" />
            </div>

            {/* Shopping Cart Trigger */}
            <button 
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

            {/* Mobile Menu trigger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/15 bg-[#081C2B] px-5 py-4 space-y-2.5 animate-fadeIn">
            <Link 
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-100 border-b border-white/10 hover:text-teal-300 cursor-pointer"
            >
              Home
            </Link>
            <div className="py-2 border-b border-white/10">
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-white mb-2 hover:text-teal-300"
              >
                Products
              </Link>
              <div className="pl-4 space-y-2 border-l-2 border-teal-500/50">
                {CATEGORIES.map(cat => (
                  <Link
                    key={cat}
                    to={getCategoryUrl(cat)}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-left py-1 text-[13px] font-medium text-slate-300 hover:text-teal-300 cursor-pointer"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
            <Link 
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-100 border-b border-white/10 hover:text-teal-300 cursor-pointer"
            >
              About
            </Link>
            <Link 
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-100 border-b border-white/10 hover:text-teal-300 cursor-pointer"
            >
              Contact Support
            </Link>
            <Link 
              to="/coa"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-100 border-b border-white/10 hover:text-teal-300 cursor-pointer"
            >
              COA
            </Link>
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                if (totalCartCount > 0) {
                  setCartOpen(true);
                } else {
                  navigate('/products');
                }
              }}
              className="block w-full text-center py-2.5 text-xs font-extrabold bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-xl"
            >
              Order Now
            </button>
          </div>
        )}
      </header>

      {/* 3. URL-DRIVEN ROUTES */}
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSlider 
                  onShopClick={() => navigate('/products')}
                  onCalculatorClick={() => navigate('/calculator')}
                />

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
                    Same-Day Dispatch Before 12:00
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

            {/* BEST SELLERS GRID / MOST ORDERED */}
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
                    to="/products"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline cursor-pointer"
                  >
                    Full Catalogue
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {PRODUCTS.slice(0, 8).map(product => (
                    <div 
                      key={product.slug}
                      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-teal-500/30 hover:shadow-lg transition-all duration-300"
                    >
                      <Link
                        to={`/products/${product.slug}`}
                        className="relative aspect-square overflow-hidden bg-slate-50 border-b border-slate-100 flex items-center justify-center p-6"
                      >
                        <img referrerPolicy="no-referrer" 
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
                            to={`/products/${product.slug}`}
                            className="block font-sans font-extrabold text-[14px] text-slate-900 hover:text-teal-700 leading-tight truncate transition-colors"
                          >
                            {product.code}
                          </Link>
                          <p className="text-[11px] text-slate-500 truncate mt-1 font-medium">
                            {product.name}
                          </p>
                          
                          {/* Stars */}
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
                              to={`/products/${product.slug}`}
                              className="text-xs text-teal-600 hover:text-teal-700 hover:underline cursor-pointer font-bold"
                            >
                              Details
                            </Link>
                          </div>

                          <button
                            onClick={() => handleDirectAddToCart(product)}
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
                        to="/kit-builder"
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-600 text-white px-6 py-3.5 text-xs font-bold hover:bg-teal-700 transition-all cursor-pointer shadow-md"
                      >
                        Start Building
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative flex justify-center">
                    <div className="h-64 w-64 rounded-full bg-gradient-to-tr from-teal-500/10 to-transparent absolute blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                    <img referrerPolicy="no-referrer" 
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
                  
                  {/* Background decoration */}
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
                          {isSubmittingWholesale ? (
                            <>
                              <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Requesting Quote Info...
                            </>
                          ) : (
                            "Request net-30 Quote Information"
                          )}
                        </button>
                      </form>

                      {wholesaleSuccess && (
                        <div className="mt-3 bg-teal-50 text-teal-800 border border-teal-200 py-2 px-3 rounded-xl text-[11px] font-semibold text-center animate-pulse">
                          ✓ Inquiry submitted. A lab contract representative will respond within 1 business day.
                        </div>
                      )}

                      <p className="text-[10px] text-slate-500 text-center mt-3">
                        Alternatively, reach us directly via <span className="text-slate-800 font-bold underline">info@alluviretat.uk</span>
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
                    <Link to="/products" className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900">
                      UK peptide catalogue
                    </Link>
                    —including our flagship{' '}
                    <Link to="/products/alluvi-retatrutide-40mg" className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900">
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
                    <Link to="/coa" className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900">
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
                    <Link to="/calculator" className="text-teal-700 font-bold underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900">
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
                    to="/faqs"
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
                  Not for human consumption. This product is sold exclusively for analytical in-vitro laboratory research and educational study variables. It is not intended to diagnose, treat, prevent, or cure any disease. All research descriptions listed are sourced from public peer-reviewed scientific journals for educational analysis.
                </p>
                <p className="text-[11px] leading-relaxed text-graphite/70">
                  By completing any simulated purchases, you verify that you are a qualified scientific professional in accordance with all applicable UK and international biological regulations.
                </p>
              </div>
            </section>
              </>
            }
          />

          {/* SHOP / PRODUCTS CATALOG ROUTE */}
          <Route
            path="/products"
            element={
              <div className="py-8 sm:py-16 bg-slate-50 min-h-[600px] border-b border-slate-200" id="shop-top">
                <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  {/* Header Title */}
                  <div className="mb-10 text-center sm:text-left">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
                      Lab Certified Inventory
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-4">
                      Research Peptide Catalog
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl font-medium">
                      Accredited solid-phase synthesis dry compounds. Average sequence purity &gt;99.0% verified via high-performance chromatography.
                    </p>

                    {/* Sub-tools Quick-bar */}
                    <div className="flex flex-wrap gap-2.5 mt-6 justify-center sm:justify-start">
                      <Link 
                        to="/kit-builder" 
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 px-3.5 py-2 rounded-xl transition-colors border border-teal-200 shadow-sm"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Build Custom Assay Kit (20% OFF)
                      </Link>
                      <Link 
                        to="/calculator" 
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-white hover:bg-slate-50 px-3.5 py-2 rounded-xl transition-colors border border-slate-200 shadow-sm"
                      >
                        <FlaskConical className="h-3.5 w-3.5" />
                        Reconstitution Calculator
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Categories Rail filter */}
                    <div className="lg:col-span-3 space-y-2 lg:sticky lg:top-24">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 block">
                        Filter Classifications
                      </h3>
                      <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
                        {CATEGORIES.map(cat => (
                          <button
                            key={cat}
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

                    {/* Right Product Grid */}
                    <div className="lg:col-span-9">
                      <div className="flex justify-between items-center mb-6 pb-2 border-b border-slate-200">
                        <span className="text-xs font-bold text-slate-500">
                          Showing {filteredProducts.length} certified compounds
                        </span>
                        {searchInput && (
                          <button 
                            onClick={() => handleSearchChange('')}
                            className="text-xs text-teal-600 font-bold hover:underline cursor-pointer"
                          >
                            Clear Search
                          </button>
                        )}
                      </div>

                      {filteredProducts.length === 0 ? (
                        <div className="text-center py-20 border border-dashed border-slate-300 rounded-2xl bg-white shadow-sm">
                          <FlaskConical className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                          <p className="font-bold text-slate-800 text-sm">No research compounds found</p>
                          <p className="text-xs text-slate-500 mt-1">Try modifying your search or choosing another classification filter.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          {filteredProducts.map(product => (
                            <div 
                              key={product.slug}
                              className="group border border-slate-200 bg-white rounded-xl overflow-hidden hover:shadow-lg hover:border-teal-500/30 transition-all duration-300 flex flex-col justify-between"
                            >
                              <Link
                                to={`/products/${product.slug}`}
                                className="relative aspect-square bg-slate-50 flex items-center justify-center p-6 border-b border-slate-100"
                              >
                                <img referrerPolicy="no-referrer" src={product.img} alt={product.code} className="h-28 w-auto object-contain group-hover:scale-105 transition-transform duration-500" />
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
                                    to={`/products/${product.slug}`}
                                    className="block font-extrabold text-sm text-slate-900 hover:text-teal-700 tracking-tight mt-1 transition-colors"
                                  >
                                    {product.code}
                                  </Link>
                                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-snug font-medium">
                                    {product.short || `${product.name} synthesized for analytical scientific assays.`}
                                  </p>
                                </div>

                                {/* DUAL BUTTON FOOTER: VIEW SPECS & ADD TO CART */}
                                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-2">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <span className="text-[8px] text-slate-400 uppercase tracking-wider block leading-none font-bold">Starting Variant</span>
                                      <span className="font-bold text-sm text-slate-900 font-mono">£{product.price.toFixed(2)}</span>
                                    </div>
                                    <Link
                                      to={`/products/${product.slug}`}
                                      className="text-teal-600 hover:text-teal-700 text-[11px] font-bold cursor-pointer hover:underline"
                                    >
                                      View Specs →
                                    </Link>
                                  </div>
                                  
                                  <button
                                    onClick={() => handleDirectAddToCart(product)}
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
            }
          />

          {/* INDIVIDUAL PRODUCT DETAIL ROUTE */}
          <Route
            path="/products/:slug"
            element={
              <ProductDetailPage
                onAddToCart={handleAddToCart}
                onOpenCart={() => setCartOpen(true)}
              />
            }
          />

          {/* BUNDLE KIT BUILDER ROUTE */}
          <Route
            path="/kit-builder"
            element={<KitBuilder onAddKitToCart={handleAddKitToCart} />}
          />

          {/* PEPTIDE RECONSTITUTION CALCULATOR ROUTE */}
          <Route path="/calculator" element={<PeptideCalculator />} />

          {/* CERTIFICATES OF ANALYSIS ROUTE */}
          <Route path="/coa" element={<CoaPage />} />

          {/* ABOUT US ROUTE */}
          <Route
            path="/about"
            element={
              <div className="py-16 sm:py-24 bg-slate-50 min-h-[600px] border-b border-slate-200">
            <div className="container-edge max-w-5xl mx-auto px-4 sm:px-6">
              
              <div className="text-center mb-16">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
                  Established 2012
                </span>
                <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-5">
                  About AlluviRetat
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl mx-auto font-medium leading-relaxed">
                  Trusted by universities, clinical labs, and independent researchers across the United Kingdom and Europe for high-precision analytical research chemical variables.
                </p>
              </div>

              <div className="space-y-12 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                
                {/* 3 Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
                    <div className="h-9 w-9 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                      <FlaskConical className="h-5 w-5" />
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-base">Purity Threshold Guarantee</h3>
                    <p>
                      Every batch of lyophilised material is routed through HPLC purification steps. The resulting chromatogram matches retention peaks to verify absolute purity thresholds before shipping approval. By strictly maintaining an average purity &gt;99.0%, we ensure reliable analytical benchmarks for biological in-vitro models.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
                    <div className="h-9 w-9 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                      <Award className="h-5 w-5" />
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-base">Molecular Fidelity Verification</h3>
                    <p>
                      Liquid Chromatography–Mass Spectrometry (LC-MS) checks verify the sequence molecular weight. Sequence deletions or truncation by-products are identified, ensuring that the final peptide delivered is exactly the correct configuration as requested.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
                  <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                    <Truck className="h-5 w-5 text-teal-600" />
                    Cold-Chain Packaging &amp; Shipping
                  </h3>
                  <p>
                    Humidity and fluctuating temperatures are the primary degrading factors for dry research peptides. To keep materials stable, we lyophilise them under strict freeze-dry conditions, vacuum seal them, and dispatch them inside specialized insulated cold-chain packets with protective gel refrigeration ice blocks.
                  </p>
                </div>

                {/* Team & Mission */}
                <div className="border-t border-slate-200/60 pt-10 text-center space-y-3 max-w-lg mx-auto">
                  <p className="text-teal-700 font-sans font-bold text-base">"Supplying the clinical science frontier with flawless compound stability."</p>
                  <p className="text-[11px] text-slate-400 font-medium">
                    Our partner synthesis labs operate certified cleanrooms complying with international biosafety frameworks. We do not manufacture, market, or approve compounds for human diagnostic or consumer applications.
                  </p>
                </div>

              </div>

              {/* SIX REASONS SECTION INSIDE ABOUT */}
              <div className="mt-20 pt-16 border-t border-slate-200/60">
                <div className="text-center mb-10 max-w-xl mx-auto">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-teal-700 bg-teal-50 px-3 py-1 rounded-full font-mono">
                    Quality Benchmarks
                  </span>
                  <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl sm:text-3xl mt-4">
                    Six reasons researchers stay with us.
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: '99%+ purity, every batch', text: 'HPLC + Mass Spec verified by an independent accredited laboratory before any batch goes on sale.', icon: FlaskConical },
                    { title: 'Free Priority Shipping', text: 'Free next-day tracked delivery on all UK orders. Safe temperature-insulated cold pack packaging included.', icon: Truck },
                    { title: 'Free reship guarantee', text: 'If an order is lost or damaged in transit, we reship immediately at zero extra cost to your laboratory.', icon: ShieldCheck },
                    { title: 'Always in stock', text: 'GLP-1 analogs, Tissue Peptides, and all listed chemicals are kept consistently in stock — no backorders.', icon: Award },
                    { title: 'Kit builder — save 20%', text: 'Mix any 5 or 10 compounds and save up to 20% automatically. Custom kit added instantly to the cart.', icon: Zap },
                    { title: 'Same-day UK dispatch', text: 'Place your order before 12:00 GMT and it is prepared, packed cold, and dispatched within the hour.', icon: Check }
                  ].map((item, index) => (
                    <div 
                      key={index}
                      className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-teal-500/30 hover:shadow-md transition-all duration-300 relative group"
                    >
                      <span className="absolute top-4 right-4 font-mono text-[10px] font-bold text-teal-600/20 tracking-widest group-hover:text-teal-600/60 transition-colors">
                        0{index + 1}
                      </span>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-600 mb-3 border border-teal-100">
                        <item.icon className="h-4.5 w-4.5" />
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-[14px]">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500 font-medium">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
            }
          />

          {/* STANDALONE FAQ ROUTE */}
          <Route
            path="/faqs"
            element={
              <div className="py-16 sm:py-24 bg-slate-50 min-h-[600px] border-b border-slate-200">
            <div className="container-edge max-w-4xl mx-auto px-4 sm:px-6">
              
              <div className="text-center mb-16">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
                  FAQ &amp; Help Desk
                </span>
                <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-5">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl mx-auto font-medium leading-relaxed">
                  Find fast explanations regarding our laboratory shipping parameters, pro-forma invoicing, net-30 accounts, and purity compliance guidelines.
                </p>
              </div>

              <div className="space-y-3 max-w-3xl mx-auto text-center">
                {FAQS.map((faq, index) => {
                  const isOpen = openFAQIndex === index;
                  return (
                    <div 
                      key={index} 
                      className="border border-slate-200 bg-white rounded-2xl overflow-hidden transition-all shadow-sm"
                    >
                      <button
                        onClick={() => setOpenFAQIndex(isOpen ? null : index)}
                        className="relative w-full flex items-center justify-center text-center px-12 py-5 focus:outline-none cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-extrabold text-slate-900 hover:text-teal-600 transition-colors text-center">
                          {faq.q}
                        </span>
                        <ChevronDown className={`absolute right-5 h-4 w-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-teal-600' : ''}`} />
                      </button>
                      
                      
                        {isOpen && (
                          <div className="overflow-hidden">
                            <p className="px-6 sm:px-10 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium border-t border-slate-100 bg-slate-50/50 text-center">
                              {faq.a}
                            </p>
                          </div>
                        )}
                      
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
            }
          />

          {/* BLOG ROUTE */}
          <Route
            path="/blog"
            element={
              <div className="py-16 sm:py-24 bg-slate-50 min-h-[600px] border-b border-slate-200">
                <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  {/* Blog Main Header */}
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

                  {/* SECTION: Research notes & guides */}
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
                      <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase font-bold">Educational Reference Only</span>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {ARTICLES.map(article => (
                        <Link 
                          key={article.slug}
                          to={`/blog/${article.slug}`}
                          className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-teal-500/30 transition-all duration-300 cursor-pointer"
                        >
                          <div className="aspect-[16/10] overflow-hidden bg-slate-100 flex items-center justify-center relative">
                            <img referrerPolicy="no-referrer" 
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

                  {/* SECTION: Research Intranasal Sprays */}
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
                        to={getCategoryUrl('Nasal Sprays')}
                        className="text-xs font-bold text-teal-600 hover:underline cursor-pointer tracking-wider"
                      >
                        View All Nasal Sprays →
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {PRODUCTS.filter(p => p.category === 'Nasal Sprays').slice(0, 4).map(product => (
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
                                to={`/products/${product.slug}`}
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
                                to={`/products/${product.slug}`}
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

              {/* SECTION: From synthesis to your lab. */}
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
                  {/* Connect line on desktop */}
                  <div className="hidden md:block absolute top-6 left-[16.6%] right-[16.6%] h-0.5 bg-slate-200 z-0" />

                  {[
                    { step: '01', title: 'Synthesized in the UK', text: 'Solid-phase peptide synthesis (SPPS) in ISO-certified UK contract labs. Verified sequence and sequence accuracy.' },
                    { step: '02', title: 'Third-party verified', text: 'Every production batch is routed to an independent accredited laboratory for HPLC purity and LC-MS identification.' },
                    { step: '03', title: 'Safe cold-chain dispatch', text: 'Vials are packed into insulated cold containers with temperature stabilizing cooling packs for next-day UK arrival.' }
                  ].map((proc, index) => (
                    <div key={index} className="flex flex-col items-center text-center relative z-10">
                      <div className="h-12 w-12 rounded-full bg-white border-2 border-teal-600 flex items-center justify-center shadow-md font-mono text-xs font-bold text-teal-600 mb-4">
                        {proc.step}
                      </div>
                      <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">{proc.title}</h3>
                      <p className="mt-2 text-xs text-slate-500 leading-relaxed max-w-xs font-medium">{proc.text}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
            }
          />

          {/* INDIVIDUAL BLOG ARTICLE ROUTE */}
          <Route path="/blog/:slug" element={<ArticleDetailPage />} />

          {/* CONTACT ROUTE */}
          <Route
            path="/contact"
            element={
              <div className="py-16 sm:py-24 bg-slate-50 min-h-[600px] border-b border-slate-200">
            <div className="container-edge max-w-6xl mx-auto px-4 sm:px-6">
              
              <div className="text-center mb-16">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
                  Secure Customer Desk
                </span>
                <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-5">
                  Contact AlluviRetat
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl mx-auto font-medium leading-relaxed">
                  Reach our billing, lab dispatch, or general academic support. We aim to respond to all institutional queries within 1 business day.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left Column: Form */}
                <div className="lg:col-span-7 bg-white border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
                  <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3">
                    Send Inquiry Ticket
                  </h3>

                  {contactSuccess ? (
                    <div className="bg-teal-50 border border-teal-100 text-slate-800 rounded-2xl p-6 text-center space-y-3">
                      <div className="h-12 w-12 rounded-full bg-teal-100/50 flex items-center justify-center mx-auto text-teal-700">
                        <Check className="h-6 w-6" />
                      </div>
                      <p className="font-extrabold text-slate-900">Inquiry Transmitted Successfully</p>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        Thank you. Your science inquiry has been routed to our clinical support team. A representative will respond to your registered address at <span className="text-slate-900 font-bold">{contactForm.email}</span> within 24 hours.
                      </p>
                      <button 
                        onClick={() => { setContactSuccess(false); setContactForm({ name: '', email: '', subject: '', message: '' }); }}
                        className="mt-3 text-xs text-teal-700 hover:underline font-bold"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form 
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setIsSubmittingContact(true);
                        try {
                          const response = await fetch('/api/send-email', {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                              type: 'contact',
                              data: {
                                name: contactForm.name,
                                email: contactForm.email,
                                subject: contactForm.subject,
                                message: contactForm.message
                              }
                            })
                          });
                          if (response.ok) {
                            setContactSuccess(true);
                          } else {
                            alert('Failed to transmit inquiry automatically. Please try again or email us directly.');
                          }
                        } catch (err) {
                          console.error(err);
                          alert('Failed to transmit inquiry automatically. Please try again or email us directly.');
                        } finally {
                          setIsSubmittingContact(false);
                        }
                      }} 
                      className="space-y-4"
                    >
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Researcher Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={contactForm.name}
                          onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Dr. Alexander Fleming"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="alexander@oxford.ac.uk"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Subject *
                        </label>
                        <input
                          required
                          type="text"
                          value={contactForm.subject}
                          onChange={(e) => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                          placeholder="HPLC Batch Assay Inquiry"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Your Message / Inquiry Details *
                        </label>
                        <textarea
                          required
                          rows={5}
                          value={contactForm.message}
                          onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                          placeholder="Please supply information on sequence fidelity testing for Batch #2299..."
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmittingContact}
                        className={`w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl text-xs transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-2 ${
                          isSubmittingContact ? 'opacity-70 cursor-not-allowed' : ''
                        }`}
                      >
                        {isSubmittingContact ? (
                          <>
                            <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Transmitting Security Inquiry Ticket...
                          </>
                        ) : (
                          "Transmit Security Inquiry Ticket"
                        )}
                      </button>
                    </form>
                  )}
                </div>

                {/* Right Column: Info Coordinates */}
                <div className="lg:col-span-5 space-y-8">
                  <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 space-y-4">
                    <h4 className="font-bold text-slate-800 uppercase tracking-wider text-xs">Direct Support</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      For registered universities, clinics, and CRO contract research platforms seeking Net-30 invoice facilities:
                    </p>
                    <div className="font-mono text-xs text-slate-800 space-y-1">
                      <div className="text-teal-600 font-bold">Email: info@alluviretat.uk</div>
                      <div className="font-bold">
                        WhatsApp / Phone Support:{' '}
                        <a
                          href="https://wa.me/447456042074"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-600 hover:underline"
                        >
                          +44 7456 042074
                        </a>
                      </div>
                      <div className="text-slate-400 font-medium">Registered Dispatch Office: London Science Cluster, EC1A</div>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 space-y-3">
                    <h4 className="font-bold text-slate-800 uppercase tracking-wider text-xs">Academic Quotes</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      Certified institutions can upload formal Purchase Orders (POs) directly via email for rapid batch allocations and prioritised courier dispatch.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>
            }
          />

          {/* DEDICATED LEGAL ROUTES */}
          <Route path="/terms" element={<LegalPage page="terms" />} />
          <Route path="/privacy" element={<LegalPage page="privacy" />} />
          <Route path="/shipping-returns" element={<LegalPage page="shipping" />} />
          <Route path="/compliance" element={<LegalPage page="compliance" />} />
          <Route path="/cookies" element={<LegalPage page="cookies" />} />

          {/* 404 NOT FOUND FALLBACK ROUTE */}
          <Route
            path="*"
            element={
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
                      to="/"
                      className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors"
                    >
                      Return Home
                    </Link>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold px-5 py-3 rounded-xl transition-colors"
                    >
                      Browse Products
                    </Link>
                  </div>
                </div>
              </div>
            }
          />
        </Routes>
      </main>

      {/* 4. COMPACT STRONG-COLOR FOOTER WITH LEGAL PAGES & KEY DETAILS */}
      <footer className="border-t-4 border-teal-500 bg-[#0B2538] text-white py-6 mt-auto">
        <div className="container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-5 pb-4 border-b border-white/15">
            
            {/* Column 1: Brand, Facility & Dispatch Info */}
            <div className="col-span-2 lg:col-span-4 space-y-2">
              <Link to="/" className="inline-flex items-baseline gap-2 focus:outline-none">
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
                <li><Link to="/products" className="hover:text-teal-300 transition-colors">All Compounds</Link></li>
                <li><Link to="/kit-builder" className="hover:text-teal-300 transition-colors">Custom Kit Builder</Link></li>
                <li><Link to="/calculator" className="hover:text-teal-300 transition-colors">Peptide Calculator</Link></li>
                <li><Link to="/coa" className="hover:text-teal-300 transition-colors">Batch COAs</Link></li>
                <li><Link to="/faqs" className="hover:text-teal-300 transition-colors">FAQs</Link></li>
              </ul>
            </div>

            {/* Column 3: Legal Pages */}
            <div className="col-span-1 lg:col-span-3">
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-teal-300 mb-2">
                Legal &amp; Policies
              </h4>
              <ul className="space-y-1 text-xs text-slate-200 font-medium">
                <li><Link to="/terms" className="hover:text-teal-300 transition-colors">Terms &amp; Conditions</Link></li>
                <li><Link to="/privacy" className="hover:text-teal-300 transition-colors">Privacy Policy (UK GDPR)</Link></li>
                <li><Link to="/shipping-returns" className="hover:text-teal-300 transition-colors">Shipping &amp; Returns Policy</Link></li>
                <li><Link to="/compliance" className="hover:text-teal-300 transition-colors">Research Use Disclaimer</Link></li>
                <li><Link to="/cookies" className="hover:text-teal-300 transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>

            {/* Column 4: Direct Support, Hours & Payment */}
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
                  <Link to="/about" className="hover:text-teal-300 underline-offset-2 hover:underline">About Us</Link>
                  <span className="text-white/25">·</span>
                  <Link to="/blog" className="hover:text-teal-300 underline-offset-2 hover:underline">Blog</Link>
                  <span className="text-white/25">·</span>
                  <Link to="/contact" className="hover:text-teal-300 underline-offset-2 hover:underline">Contact Desk</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Bottom Bar: Copyright, Trust Details & Legal Notice */}
          <div className="pt-3 flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] text-slate-300">
            <div className="text-center md:text-left">
              © {new Date().getFullYear()} AlluviRetat UK. Strictly for laboratory &amp; in-vitro research use only — not for human consumption.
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

      {/* 5. SHOPPING CART SIDEBAR DRAWER (ANIMATED) */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        customKits={customKits}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onRemoveKit={handleRemoveKit}
        onClearCart={handleClearCart}
      />
      

      {/* FLOATING ROUND WHATSAPP LIVE CHAT BUTTON */}
      <a
        href="https://wa.me/447456042074"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp +44 7456 042074"
        title="WhatsApp: +44 7456 042074"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg shadow-black/25 hover:shadow-xl transition-all duration-200 hover:scale-110 ring-2 ring-white/80"
      >
        <svg
          className="h-8 w-8 fill-white"
          viewBox="0 0 32 32"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.352.615 4.647 1.784 6.671L2.667 29.333l6.83-1.79A13.27 13.27 0 0016.004 29.333c7.363 0 13.33-5.97 13.33-13.333S23.367 2.667 16.004 2.667zm0 24.42c-2.008 0-3.975-.54-5.689-1.56l-.408-.242-4.053 1.063 1.082-3.952-.266-.423a11.033 11.033 0 01-1.694-5.973c0-6.113 4.974-11.087 11.092-11.087 2.963 0 5.747 1.155 7.84 3.25a11.015 11.015 0 013.246 7.837c0 6.114-4.976 11.087-11.15 11.087zm6.08-8.303c-.333-.167-1.973-.973-2.279-1.084-.306-.111-.528-.167-.75.167-.222.333-.861 1.084-1.056 1.306-.194.222-.389.25-.722.083-.333-.167-1.408-.519-2.681-1.655-.991-.884-1.66-1.976-1.855-2.31-.194-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.65-.546-.562-.75-.573-.194-.01-.417-.012-.639-.012-.222 0-.583.083-.889.417-.306.333-1.167 1.14-1.167 2.779s1.195 3.223 1.362 3.445c.167.222 2.352 3.59 5.696 5.035.796.344 1.417.549 1.901.702.799.254 1.526.218 2.101.132.641-.096 1.973-.806 2.251-1.584.278-.778.278-1.445.194-1.584-.083-.139-.306-.222-.639-.389z" />
        </svg>
      </a>

    </div>
  );
}
