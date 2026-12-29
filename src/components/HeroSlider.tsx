import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface HeroSliderProps {
  onShopClick: () => void;
  onCalculatorClick: () => void;
}

interface HeroSlide {
  id: number;
  indexLabel: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  image: string;
  alt: string;
  objectPosition: string;
  textZoneFade: string;
}

const SLIDE_DURATION_MS = 6000;

const SLIDES: HeroSlide[] = [
  {
    id: 1,
    indexLabel: '01',
    navLabel: 'Alluvi Retatrutide',
    eyebrow: 'Alluvi Healthcare UK · >99% HPLC Purity · Batch-Certified',
    title: 'Alluvi Retatrutide',
    highlight: 'by Alluvi Healthcare',
    subtitle:
      'Alluvi Healthcare supplies batch-verified Alluvi Retatrutide 40mg formulations and lyophilised vials across the UK, independently HPLC-tested for consistent in-vitro assay performance.',
    image: '/hero/slide-1.jpg',
    alt: 'Alluvi Retatrutide 40mg by Alluvi Healthcare UK research peptide box, pre-calibrated research pen, and lyophilized vials on a laboratory bench',
    objectPosition: 'object-[68%_center] md:object-center',
    textZoneFade:
      'w-full md:w-[48%] bg-gradient-to-r from-white/75 via-white/35 to-transparent',
  },
  {
    id: 2,
    indexLabel: '02',
    navLabel: 'Alluvi Healthcare',
    eyebrow: 'Alluvi Healthcare Analytical Standards · UK & EU Cold-Chain Dispatch',
    title: 'Certified',
    highlight: 'Alluvi Retatrutide Purity',
    subtitle:
      'Every Alluvi Healthcare production lot undergoes independent third-party HPLC and LC-MS testing with traceable Certificate of Analysis documentation prior to same-day UK release.',
    image: '/hero/slide-2.jpg',
    alt: 'Laboratory specialist inspecting an Alluvi Healthcare Alluvi Retatrutide 40mg research pen alongside lyophilized vials',
    objectPosition: 'object-[70%_center] md:object-center',
    textZoneFade:
      'w-full md:w-[42%] bg-gradient-to-r from-white/65 via-white/25 to-transparent',
  },
  {
    id: 3,
    indexLabel: '03',
    navLabel: 'UK Research Kits',
    eyebrow: 'Alluvi Healthcare Presentation Kits · Ready for UK Lab Workflows',
    title: 'Precision-Calibrated',
    highlight: 'Alluvi Retatrutide Kits',
    subtitle:
      'Purpose-built Alluvi Healthcare laboratory kits pairing calibrated research devices with sealed lyophilised vials for reproducible, multi-phase experimental protocols.',
    image: '/hero/slide-3.jpg',
    alt: 'Open Alluvi Retatrutide 40mg presentation kit by Alluvi Healthcare containing calibrated research pen and sealed lyophilized vials',
    objectPosition: 'object-[72%_center] md:object-center',
    textZoneFade:
      'w-full md:hidden bg-gradient-to-r from-white/75 via-white/30 to-transparent',
  },
];

export default function HeroSlider({ onShopClick, onCalculatorClick }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = SLIDES[currentSlide];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured research compounds"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
      }}
      tabIndex={0}
      className="relative w-full h-[calc(100vh-102px)] min-h-[440px] max-h-[820px] overflow-hidden bg-white select-none focus:outline-none"
    >
      {/* Background Slides — Full-Bleed Original Color Cover Photography */}
      {SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`w-full h-full object-cover ${slide.objectPosition} will-change-transform transition-transform ease-linear ${
                prefersReducedMotion
                  ? 'scale-100 duration-0'
                  : isActive
                    ? 'scale-[1.04] duration-[6500ms]'
                    : 'scale-100 duration-700'
              }`}
            />

            {/* Whisper-Soft Light Feather Strictly Behind Left Copy Zone (Preserves Original Image Color) */}
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 ${slide.textZoneFade}`}
            />
          </div>
        );
      })}

      {/* Editorial Foreground Content — Left-Aligned Over Clean Negative Space */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center">
        <div className="w-full max-w-lg lg:max-w-[520px] pb-14 sm:pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-teal-800 mb-3 sm:mb-4">
                {activeSlide.eyebrow}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-sans font-extrabold text-slate-900 tracking-tight leading-[1.08] text-balance mb-4 sm:mb-5">
                {activeSlide.title}{' '}
                <span className="text-teal-700">{activeSlide.highlight}</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed max-w-md mb-6 sm:mb-8">
                {activeSlide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onShopClick}
                  className="bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl transition-colors shadow-sm cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  Browse Compound Inventory
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={onCalculatorClick}
                  className="bg-white/90 hover:bg-white text-slate-800 border border-slate-300/90 text-xs sm:text-sm font-bold px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl transition-colors shadow-sm backdrop-blur-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  Reconstitution Calculator
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Revolution Slider Bottom Slide Switcher, Progress Timeline & Prev/Next Controls */}
      <div className="absolute bottom-5 sm:bottom-6 inset-x-0 z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2.5 bg-white/85 backdrop-blur-md border border-slate-200/80 rounded-xl px-2.5 py-2 shadow-sm">
            {SLIDES.map((slide, index) => {
              const isActive = index === currentSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.navLabel}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    isActive
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <span className="font-mono text-[11px] font-bold tabular-nums">
                    {slide.indexLabel}
                  </span>
                  <span className="hidden sm:inline text-xs font-semibold">
                    {slide.navLabel}
                  </span>
                  {/* Active Slide Progress Bar */}
                  <span className="absolute left-2 right-2 bottom-0.5 h-[2px] rounded-full bg-slate-200/80 overflow-hidden">
                    {isActive && (
                      <motion.span
                        key={`${currentSlide}-${isPaused ? 'paused' : 'running'}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0 : 1 }}
                        transition={
                          isPaused || prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }
                        }
                        style={{ transformOrigin: 'left' }}
                        className="block h-full w-full bg-teal-600"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md border border-slate-200/80 rounded-xl px-2 py-1.5 shadow-sm">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="h-8 w-8 rounded-lg hover:bg-slate-100 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="px-1.5 text-xs font-mono font-semibold text-slate-600 tabular-nums whitespace-nowrap">
              <span className="text-teal-700">{activeSlide.indexLabel}</span>
              <span className="mx-1" aria-hidden="true">/</span>
              <span>0{SLIDES.length}</span>
            </div>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="h-8 w-8 rounded-lg hover:bg-slate-100 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
