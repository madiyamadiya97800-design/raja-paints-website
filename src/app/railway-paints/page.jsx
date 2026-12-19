"use client";

import React from "react";
import Link from "next/link";
import { TrainFront, ShieldCheck, ArrowRight, FileText, Layers } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import HdCarousel from "@/components/HdCarousel";
import { RAILWAY_SLIDES, RAILWAY_PRODUCTS, INDUSTRIAL_RANGE } from "@/lib/businessData";

export default function RailwayPaintsPage() {
  const { t, lang } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header + 6-HD-Photo Auto-Sliding Railway Banner */}
      <div className="mb-10 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#8c2181]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#8c2181] dark:text-[#e592dd]">
            <TrainFront className="h-3.5 w-3.5" /> {t.sections.railwayEyebrow}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            {t.hero.pathRailwayTitle}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {t.sections.railwaySub}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact?type=railway" className="btn-orange inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm">
              <FileText className="h-4 w-4" /> {t.actions.requestTds}
            </Link>
            <Link href="/shades" className="rounded-xl border border-[var(--border-subtle)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] hover:border-[#f6911d]">
              {lang === "hi" ? "IS / रेलवे शेड्स देखें" : "IS / Railway Shades"}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <HdCarousel
            slides={RAILWAY_SLIDES}
            lang={lang}
            intervalMs={3600}
            heightClass="h-72 sm:h-96"
            roundedClass="rounded-3xl shadow-2xl"
          />
        </div>
      </div>

      {/* Railway Coating System Diagram */}
      <section className="navy-grid-bg mb-14 rounded-3xl p-6 text-white sm:p-8">
        <div className="mb-5 flex items-center gap-2 text-[#f6911d]">
          <Layers className="h-5 w-5" />
          <h2 className="text-xl font-extrabold">
            {lang === "hi" ? "रेलवे कोटिंग सिस्टम मैपिंग" : "Railway Coating System Mapping"}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { area: lang === "hi" ? "पुराना कोच / टैंक / स्ट्रक्चर" : "Coaches / Tanks / Structures", sys: "Zinc Chrome Yellow Primer → Aluminium Paint" },
            { area: lang === "hi" ? "वैगन अंडरफ्रेम व रेल पटरी" : "Wagon Underframes & Rails", sys: "Red Oxide / Primer → Black Bituminous (IS 9862)" },
            { area: lang === "hi" ? "पुल व भारी तटीय स्टील" : "Bridges & Coastal Heavy Steel", sys: "Epilux 45 ZNPH / Epilux 610 → PU Top Coat" },
          ].map((row) => (
            <div key={row.area} className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#22b3e8]">{row.area}</div>
              <div className="mt-2 text-sm font-bold text-white">{row.sys}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Core Berger Railway Products */}
      <section className="mb-14">
        <h2 className="mb-6 text-2xl font-extrabold text-[var(--text-primary)]">
          {t.sections.railwayTitle} (6)
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RAILWAY_PRODUCTS.map((p) => (
            <div key={p.slug} className="raja-card group flex flex-col overflow-hidden rounded-2xl">
              <Link href={`/products/${p.slug}`} className="relative h-48 overflow-hidden bg-[#0e1b33]">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-[#8c2181] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                  {lang === "hi" ? p.badgeHi : p.badgeEn}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-[11px] font-bold uppercase text-[#e07d00] dark:text-[#f6911d]">{p.role} • {p.packs}</div>
                <h3 className="mt-1 text-base font-extrabold text-[var(--text-primary)]">{p.name}</h3>
                <p className="mt-1.5 flex-1 text-xs text-[var(--text-secondary)]">{lang === "hi" ? p.summaryHi : p.summaryEn}</p>
                <div className="mt-4 flex gap-2 border-t border-[var(--border-subtle)] pt-4">
                  <Link href={`/products/${p.slug}`} className="flex-1 rounded-xl border border-[var(--border-subtle)] py-2 text-center text-xs font-bold hover:border-[#f6911d]">
                    {t.actions.viewProduct}
                  </Link>
                  <Link href={`/contact?product=${encodeURIComponent(p.name)}`} className="btn-orange flex-1 rounded-xl py-2 text-center text-xs">
                    {t.actions.getQuote}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9 Extended Industrial Coatings Range */}
      <section className="mb-14">
        <h2 className="mb-6 text-2xl font-extrabold text-[var(--text-primary)]">
          {t.sections.industrialRangeTitle} (9)
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {INDUSTRIAL_RANGE.map((item) => (
            <div key={item.name} className="raja-card overflow-hidden rounded-2xl">
              <div className="flex h-44 items-center justify-center bg-white p-3">
                <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
              </div>
              <div className="p-4">
                <span className="rounded-full bg-[#173460]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#173460] dark:bg-[#22b3e8]/15 dark:text-[#7bd3f6]">
                  {item.category}
                </span>
                <h3 className="mt-2 text-sm font-bold text-[var(--text-primary)]">{item.name}</h3>
                <Link
                  href={`/contact?product=${encodeURIComponent(item.name)}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#e07d00] hover:underline dark:text-[#f6911d]"
                >
                  {t.actions.getQuote} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Transparency Callout */}
      <div className="raja-card flex items-start gap-4 rounded-2xl border-l-4 border-l-[#f6911d] p-5">
        <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#f6911d]" />
        <div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.certSeparationTitle}</h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">{t.certSeparationText}</p>
        </div>
      </div>
    </div>
  );
}
