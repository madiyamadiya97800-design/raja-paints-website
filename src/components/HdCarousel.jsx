"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Smooth 6-Slide Auto-Playing HD Photo Carousel
 * Supports pause-on-hover, arrows, dots, and bilingual captions.
 */
export default function HdCarousel({
  slides = [],
  lang = "en",
  intervalMs = 3800,
  heightClass = "h-72 sm:h-80",
  badge = null,
  roundedClass = "rounded-2xl",
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = setInterval(() => {
      setIdx((p) => (p + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [paused, slides.length, intervalMs]);

  if (!slides.length) return null;

  const prev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIdx((p) => (p - 1 + slides.length) % slides.length);
  };
  const next = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIdx((p) => (p + 1) % slides.length);
  };

  const current = slides[idx];

  return (
    <div
      className={`group relative w-full overflow-hidden bg-[#0e1b33] ${heightClass} ${roundedClass}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={lang === "hi" ? slide.titleHi : slide.titleEn}
          onError={(e) => {
            if (slide.fallback && e.currentTarget.src !== slide.fallback) {
              e.currentTarget.src = slide.fallback;
            }
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
            i === idx ? "scale-100 opacity-100" : "scale-105 opacity-0 pointer-events-none"
          }`}
        />
      ))}

      {/* Readability Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e1b33]/90 via-[#0e1b33]/25 to-transparent" />

      {badge && <div className="absolute left-4 top-4 z-10">{badge}</div>}

      {/* Slide Counter Pill */}
      <div className="absolute right-4 top-4 z-10 rounded-full bg-black/50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
        {idx + 1} / {slides.length}
      </div>

      {/* Caption & Dots */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-3">
        <div className="min-w-0 text-white">
          <div className="truncate text-sm font-bold sm:text-base drop-shadow">
            {lang === "hi" ? current.titleHi : current.titleEn}
          </div>
          <div className="truncate text-[11px] text-slate-200 sm:text-xs">
            {lang === "hi" ? current.subHi : current.subEn}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 pb-1">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIdx(i);
              }}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? "w-6 bg-[#f6911d]" : "w-1.5 bg-white/55 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Hover Arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition hover:bg-black/75 group-hover:opacity-100"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition hover:bg-black/75 group-hover:opacity-100"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
