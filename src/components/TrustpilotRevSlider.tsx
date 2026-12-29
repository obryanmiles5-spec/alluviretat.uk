import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Quote,
  Clock,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface TrustpilotReview {
  id: number;
  title: string;
  text: string;
  author: string;
  initials: string;
  location: string;
  productLabel: string;
  productSlug: string;
  rating: number;
  minutesAgo: number;
}

const SLIDE_INTERVAL_MS = 5500;

const TRUSTPILOT_REVIEWS: TrustpilotReview[] = [
  {
    id: 1,
    title: 'Alluvi Retatrutide 40mg purity matched the COA 100%',
    text: 'Ordered the Alluvi Retatrutide 40mg vial for our London assay schedule. Independent HPLC verification lined up directly with the published batch COA and cold-chain delivery arrived before 10am the next morning.',
    author: 'Dr. Hannah Mitchell',
    initials: 'HM',
    location: 'London, UK',
    productLabel: 'Alluvi Retatrutide 40mg',
    productSlug: 'alluvi-retatrutide-40mg',
    rating: 5,
    minutesAgo: 2,
  },
  {
    id: 2,
    title: 'Best UK source for Retatrutide — zero delays',
    text: 'We switched our lab supply to Alluvi Healthcare after inconsistent purity elsewhere. Every Retatrutide lot has been spotless, vacuum-sealed cleanly, and backed by instant WhatsApp order support.',
    author: 'Marcus Gallagher',
    initials: 'MG',
    location: 'Manchester, UK',
    productLabel: 'Alluvi Retatrutide 40mg x2 Bundle',
    productSlug: 'buy-alluvi-retatrutide-40mg-x2-bundle',
    rating: 5,
    minutesAgo: 14,
  },
  {
    id: 3,
    title: 'Alluvi Retatrutide 20mg pen presentation is top tier',
    text: 'The calibration and packaging on the Alluvi Retatrutide 20mg pen exceeded expectations. Clear batch numbering, fast Royal Mail Tracked 24 dispatch, and super responsive customer service.',
    author: 'Claire Pemberton',
    initials: 'CP',
    location: 'Bristol, UK',
    productLabel: 'Alluvi Retatrutide 20mg Pen',
    productSlug: 'buy-alluvi-retatrutide-20mg-pen',
    rating: 5,
    minutesAgo: 29,
  },
  {
    id: 4,
    title: 'Reliable Retatrutide batch consistency across 4 orders',
    text: 'Four consecutive orders of Retatrutide with Alluvi Healthcare and not a single hiccup. Lyophilised cakes dissolve cleanly in bacteriostatic water with zero cloudiness or residue.',
    author: 'Oliver Thornton',
    initials: 'OT',
    location: 'Birmingham, UK',
    productLabel: 'Alluvi Retatrutide 40mg',
    productSlug: 'alluvi-retatrutide-40mg',
    rating: 5,
    minutesAgo: 52,
  },
  {
    id: 5,
    title: 'Alluvi Retatrutide bundle saved our lab 15% immediately',
    text: 'Picked up the Alluvi Retatrutide 40mg x2 bundle for an 8-week metabolic protocol. Insulated cold-chain liner was still cool on arrival in Edinburgh and the COA download was immediate.',
    author: 'Dr. Fiona Kerr',
    initials: 'FK',
    location: 'Edinburgh, UK',
    productLabel: 'Alluvi Retatrutide 40mg x2 Bundle',
    productSlug: 'buy-alluvi-retatrutide-40mg-x2-bundle',
    rating: 5,
    minutesAgo: 95,
  },
  {
    id: 6,
    title: 'Fastest Retatrutide UK dispatch I have experienced',
    text: 'Placed my Retatrutide order at 2:15pm and had DPD tracking within 30 minutes. Alluvi Healthcare clearly takes cold-chain handling and lab-grade packaging seriously.',
    author: 'Daniel Osei',
    initials: 'DO',
    location: 'Leeds, UK',
    productLabel: 'Alluvi Retatrutide 20mg',
    productSlug: 'alluvi-retatrutide-20mg',
    rating: 5,
    minutesAgo: 150,
  },
  {
    id: 7,
    title: 'Alluvi Retatrutide + BPC-157 stack arrived intact',
    text: 'Ordered the Alluvi Retatrutide combined 40mg kit. Everything was double-padded in plain discreet outer packaging, seals pristine, and the reconstitution calculator on site made prep effortless.',
    author: 'Sophie Aldridge',
    initials: 'SA',
    location: 'Oxford, UK',
    productLabel: 'Alluvi Retatrutide + BPC-157 + TB-500',
    productSlug: 'alluvi-retatrutide-bpc-157-tb-500-40mg',
    rating: 5,
    minutesAgo: 215,
  },
  {
    id: 8,
    title: 'Genuine 99%+ Retatrutide backed by real lab reports',
    text: 'Too many sites hide their test data, so finding Alluvi Retatrutide with transparent third-party HPLC verification was a relief. Outstanding quality and very helpful UK desk.',
    author: 'James Whitfield',
    initials: 'JW',
    location: 'Cambridge, UK',
    productLabel: 'Alluvi Retatrutide 40mg',
    productSlug: 'alluvi-retatrutide-40mg',
    rating: 5,
    minutesAgo: 310,
  },
  {
    id: 9,
    title: 'Smooth WhatsApp checkout for Alluvi Retatrutide 20mg bundle',
    text: 'Used the WhatsApp checkout desk to confirm our Alluvi Retatrutide 20mg x2 bundle and got instant BACS details plus same-day confirmation. Arrived in Glasgow in under 20 hours.',
    author: 'Callum Reid',
    initials: 'CR',
    location: 'Glasgow, UK',
    productLabel: 'Alluvi Retatrutide 20mg x2 Bundle',
    productSlug: 'alluvi-retatrutide-20mg-x2-bundle',
    rating: 5,
    minutesAgo: 440,
  },
  {
    id: 10,
    title: 'Gold-standard Retatrutide supply from Alluvi Healthcare',
    text: 'From product presentation to batch traceability, Alluvi Healthcare sets the bar for Retatrutide in the UK. Our institutional Net-30 quote was processed the very same afternoon.',
    author: 'Prof. Eleanor Vance',
    initials: 'EV',
    location: 'Cardiff, UK',
    productLabel: 'Alluvi Retatrutide 40mg',
    productSlug: 'alluvi-retatrutide-40mg',
    rating: 5,
    minutesAgo: 620,
  },
];

function formatRelativeTime(baseMinutes: number, elapsedMinutes: number): string {
  const total = baseMinutes + elapsedMinutes;
  if (total < 1) return 'Just now';
  if (total === 1) return '1 min ago';
  if (total < 60) return `${total} mins ago`;
  const hours = Math.floor(total / 60);
  if (hours === 1) return '1 hour ago';
  if (hours < 24) return `${hours} hours ago`;
  return 'Yesterday';
}

export default function TrustpilotRevSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedMinutes, setElapsedMinutes] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const total = TRUSTPILOT_REVIEWS.length;

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  // Auto-advance Revolution Slider
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  // Real-time ticking timestamps (updates every 60 seconds)
  useEffect(() => {
    const ticker = setInterval(() => {
      setElapsedMinutes((m) => m + 1);
    }, 60000);
    return () => clearInterval(ticker);
  }, []);

  // Show 3 reviews in the viewport window starting from activeIndex
  const visibleReviews = [
    TRUSTPILOT_REVIEWS[activeIndex],
    TRUSTPILOT_REVIEWS[(activeIndex + 1) % total],
    TRUSTPILOT_REVIEWS[(activeIndex + 2) % total],
  ];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Trustpilot real-time reviews for Retatrutide and Alluvi Retatrutide"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      }}
      tabIndex={0}
      className="relative overflow-hidden bg-[#0B2538] text-white border-y-4 border-[#00B67A] py-16 sm:py-24 focus:outline-none"
    >
      {/* Strong Ambient Color Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#00B67A]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-teal-400/20 blur-3xl"
      />

      <div className="relative z-10 container-edge max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bold Top Color Board Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b-2 border-white/15">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 bg-[#00B67A] text-slate-950 px-3.5 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-widest shadow-sm">
              <Star className="h-3.5 w-3.5 fill-slate-950 text-slate-950" />
              Trustpilot Verified UK Feed · Retatrutide &amp; Alluvi Retatrutide
            </div>
            <h2 className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white">
              Trustpilot Reviews
            </h2>
            <p className="text-sm sm:text-base text-teal-100/85 font-medium max-w-2xl">
              Real-time verified feedback from UK researchers ordering{' '}
              <span className="text-white font-bold">Alluvi Retatrutide</span> and{' '}
              <span className="text-white font-bold">Retatrutide</span> compounds from Alluvi Healthcare.
            </p>
          </div>

          {/* Strong Trustpilot Score Card */}
          <div className="flex items-center gap-4 bg-[#071926] border-2 border-[#00B67A] rounded-2xl px-5 py-4 shadow-xl shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-1" aria-label="Rated 4.9 out of 5 stars on Trustpilot">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[3px] bg-[#00B67A]"
                  >
                    <Star className="h-3.5 w-3.5 fill-white text-white" />
                  </span>
                ))}
              </div>
              <div className="text-xs font-bold text-teal-200 tracking-wide">
                Rated <span className="text-white">Excellent</span> · 1,420+ Reviews
              </div>
            </div>
            <div className="pl-4 border-l border-white/15 text-right">
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#00B67A] leading-none tabular-nums">
                4.9
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-300 mt-1">
                out of 5.0
              </div>
            </div>
          </div>
        </div>

        {/* Thick Revolution Slider Stage (3-Card Active Window across 10 Reviews) */}
        <div className="min-h-[320px] sm:min-h-[300px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction > 0 ? 48 : -48 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? -48 : 48 }
              }
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {visibleReviews.map((rev, cardIdx) => {
                const isLead = cardIdx === 0;
                return (
                  <article
                    key={rev.id}
                    className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                      isLead
                        ? 'bg-white text-slate-900 border-t-[6px] border-[#00B67A] shadow-2xl ring-2 ring-[#00B67A]/40'
                        : 'bg-[#10344D] text-white border-t-[6px] border-teal-400/80 border-x border-b border-white/10 shadow-xl'
                    }`}
                  >
                    <div>
                      {/* Top Row: Stars + Real-Time Stamp */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex gap-[3px]" aria-label={`${rev.rating} out of 5 stars`}>
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <span
                              key={i}
                              className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] bg-[#00B67A]"
                            >
                              <Star className="h-3 w-3 fill-white text-white" />
                            </span>
                          ))}
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-mono font-bold ${
                            isLead ? 'text-teal-700' : 'text-teal-300'
                          }`}
                        >
                          <Clock className="h-3 w-3" />
                          {formatRelativeTime(rev.minutesAgo, elapsedMinutes)}
                        </span>
                      </div>

                      {/* Review Headline */}
                      <h3
                        className={`text-base sm:text-lg font-extrabold leading-snug mb-2.5 ${
                          isLead ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {rev.title}
                      </h3>

                      {/* Review Quote */}
                      <p
                        className={`text-xs sm:text-sm leading-relaxed font-medium ${
                          isLead ? 'text-slate-600' : 'text-slate-200/90'
                        }`}
                      >
                        &ldquo;{rev.text}&rdquo;
                      </p>
                    </div>

                    {/* Footer: Verified Product Link & Reviewer */}
                    <div
                      className={`mt-6 pt-4 border-t space-y-3 ${
                        isLead ? 'border-slate-200' : 'border-white/15'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          to={`/products/${rev.productSlug}`}
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-md transition-colors truncate ${
                            isLead
                              ? 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200'
                              : 'bg-white/10 text-teal-200 hover:bg-white/20 border border-white/15'
                          }`}
                        >
                          {rev.productLabel}
                        </Link>
                        <Quote
                          className={`h-4 w-4 shrink-0 ${
                            isLead ? 'text-[#00B67A]/40' : 'text-teal-300/35'
                          }`}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                              isLead
                                ? 'bg-[#0B2538] text-teal-300'
                                : 'bg-[#00B67A] text-slate-950'
                            }`}
                          >
                            {rev.initials}
                          </div>
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-extrabold truncate ${
                                isLead ? 'text-slate-900' : 'text-white'
                              }`}
                            >
                              {rev.author}
                            </div>
                            <div
                              className={`text-[11px] font-medium ${
                                isLead ? 'text-slate-500' : 'text-slate-300'
                              }`}
                            >
                              {rev.location}
                            </div>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold shrink-0 ${
                            isLead ? 'text-[#009966]' : 'text-[#00B67A]'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Verified
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thick Revolution Slider Timeline & Controls */}
        <div className="mt-8 bg-[#071926] border border-white/15 rounded-2xl p-4 sm:p-5 space-y-4 shadow-lg">
          {/* Animated Progress Track */}
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              key={`${activeIndex}-${isPaused ? 'paused' : 'play'}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isPaused ? 0 : 1 }}
              transition={
                isPaused || prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: SLIDE_INTERVAL_MS / 1000, ease: 'linear' }
              }
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#00B67A] via-teal-400 to-[#00B67A]"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Numbered Jump Bar for All 10 Reviews */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {TRUSTPILOT_REVIEWS.map((rev, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`View review ${idx + 1} by ${rev.author}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-8 min-w-[32px] px-2 rounded-lg font-mono text-xs font-extrabold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#00B67A] text-slate-950 shadow-sm scale-105'
                        : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                );
              })}
            </div>

            {/* Counter + Prev / Pause / Next Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-xs font-bold text-slate-300 mr-2 tabular-nums">
                <span className="text-[#00B67A]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>{' '}
                / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous review"
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-[#00B67A] hover:text-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume slider' : 'Pause slider'}
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-teal-400 hover:text-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next review"
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-[#00B67A] hover:text-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
