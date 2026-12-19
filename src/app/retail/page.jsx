"use client";

import React from "react";
import Link from "next/link";
import { Home as HomeIcon, ArrowRight, Calculator, Palette, Truck, Users } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import HdCarousel from "@/components/HdCarousel";
import { RETAIL_SLIDES, RETAIL_BRANDS } from "@/lib/businessData";

export default function RetailHubPage() {
  const { t, lang } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header + 6-HD-Photo Auto-Sliding Home & Retail Banner */}
      <div className="mb-12 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#22b3e8]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#005e90] dark:text-[#7bd3f6]">
            <HomeIcon className="h-3.5 w-3.5" /> {t.sections.brandsEyebrow}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            {t.hero.pathRetailTitle}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {t.hero.pathRetailSub}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/estimator" className="btn-orange inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm">
              <Calculator className="h-4 w-4" /> {t.nav.estimator}
            </Link>
            <Link href="/magazines" className="btn-navy inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm">
              {lang === "hi" ? "3 फ़्री कलर मैगज़ीन (PDF)" : "3 Free Magazines (PDF)"}
            </Link>
            <Link href="/shades" className="rounded-xl border border-[var(--border-subtle)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] hover:border-[#22b3e8]">
              {t.nav.shades}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <HdCarousel
            slides={RETAIL_SLIDES}
            lang={lang}
            intervalMs={3900}
            heightClass="h-72 sm:h-96"
            roundedClass="rounded-3xl shadow-2xl"
          />
        </div>
      </div>

      {/* All 8 Brands Dedicated Pages Grid */}
      <section className="mb-14">
        <h2 className="mb-6 text-2xl font-extrabold text-[var(--text-primary)]">
          {t.sections.brandsTitle}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RETAIL_BRANDS.map((b) => (
            <Link key={b.slug} href={`/brands/${b.slug}`} className="raja-card group overflow-hidden rounded-2xl">
              <div className="relative h-36 overflow-hidden bg-slate-900">
                <img src={b.image} alt={b.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 h-2 w-10 rounded-full" style={{ backgroundColor: b.color }} />
              </div>
              <div className="p-4">
                <h3 className="text-base font-extrabold text-[var(--text-primary)] group-hover:text-[#e07d00] dark:group-hover:text-[#f6911d]">
                  {lang === "hi" ? b.nameHi : b.name}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {lang === "hi" ? b.taglineHi : b.taglineEn}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#173460] dark:text-[#22b3e8]">
                  {t.actions.viewProduct} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4 Retail Utility Tools */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/estimator", icon: Calculator, en: "Quantity Estimator (kg/L)", hi: "मात्रा कैलकुलेटर (किलो/लीटर)", dEn: "Calculate putty, primer & topcoat — ZERO ₹ rates.", dHi: "पुट्टी, प्राइमर व पेंट की मात्रा जानें — बिना ₹ रेट।" },
          { href: "/shades", icon: Palette, en: "Shade Card Catalogue", hi: "शेड कार्ड कैटलॉग", dEn: "Asian Paints, Dulux, Dr. Fixit & IS / Railway shades.", dHi: "ब्रांड शेड्स और IS / रेलवे शेड्स देखें।" },
          { href: "/delivery", icon: Truck, en: "Pincode Delivery Check", hi: "पिनकोड डिलीवरी जाँच", dEn: "450001 = 2-hour express Khandwa city delivery.", dHi: "450001 = खंडवा शहर में 2-घंटे एक्सप्रेस डिलीवरी।" },
          { href: "/painters", icon: Users, en: "Painter & Contractor Zone", hi: "पेंटर और ठेकेदार ज़ोन", dEn: "Trade card registration & loyalty benefits.", dHi: "ट्रेड कार्ड रजिस्ट्रेशन और प्राथमिकता डिलीवरी।" },
        ].map(({ href, icon: Icon, en, hi, dEn, dHi }) => (
          <Link key={href} href={href} className="raja-card rounded-2xl p-5">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#173460] text-[#f6911d]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{lang === "hi" ? hi : en}</h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{lang === "hi" ? dHi : dEn}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
