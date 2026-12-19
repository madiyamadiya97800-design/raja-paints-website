"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  TrainFront,
  Home as HomeIcon,
  ShieldCheck,
  Truck,
  Award,
  Layers,
  ChevronDown,
  FileText,
  MessageCircle,
  Play,
  MapPin,
} from "lucide-react";
import { useApp } from "@/components/AppProviders";
import HdCarousel from "@/components/HdCarousel";
import {
  COMPANY,
  RAILWAY_SLIDES,
  RETAIL_SLIDES,
  RAILWAY_PRODUCTS,
  RETAIL_BRANDS,
  FAQS,
} from "@/lib/businessData";
import { MAGAZINES } from "@/lib/magazinesData";

export default function HomePage() {
  const { t, lang } = useApp();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      {/* 1. CLEAN BIG HERO BANNER */}
      <section className="navy-grid-bg relative overflow-hidden text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f6911d]/50 bg-[#f6911d]/12 px-4 py-1.5 text-xs font-semibold text-[#ffd195]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#f6911d]" />
              {t.hero.badge}
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
              {t.hero.title1}{" "}
              <span className="text-[#f6911d]">{t.hero.title2}</span>
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {t.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact" className="btn-orange inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm shadow-lg">
                <FileText className="h-4 w-4" />
                {t.hero.ctaQuote}
              </Link>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1ebe5a]"
              >
                <MessageCircle className="h-4 w-4" />
                {t.actions.whatsapp}
              </a>
              <Link
                href="/certifications"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:border-[#f6911d]"
              >
                <Play className="h-4 w-4 text-[#f6911d]" />
                {t.nav.certifications}
              </Link>
            </div>
          </div>

          {/* TWO EQUAL GIANT AUTO-SLIDING 6-HD-PHOTO PATH CARDS (LOCKED A) */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Path 1: Railway & Industrial Paints */}
            <Link
              href="/railway-paints"
              className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[#f6911d]/45 bg-[#111c34] shadow-2xl transition hover:-translate-y-1 hover:border-[#f6911d]"
            >
              <HdCarousel
                slides={RAILWAY_SLIDES}
                lang={lang}
                intervalMs={3600}
                heightClass="h-64 sm:h-72"
                roundedClass="rounded-none"
                badge={
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8c2181] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                    <TrainFront className="h-3.5 w-3.5" /> Railway &amp; Industrial
                  </span>
                }
              />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl font-extrabold text-white group-hover:text-[#f6911d]">
                  {t.hero.pathRailwayTitle}
                </h2>
                <p className="mt-2 text-sm text-slate-300">{t.hero.pathRailwaySub}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-700 pt-4">
                  <span className="text-xs font-semibold text-[#ffd195]">
                    Berger Epilux • Zinc Chrome • Bituminous • IS 9862
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[#f6911d]">
                    {t.hero.explorePath} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Path 2: Home & Retail Paints */}
            <Link
              href="/retail"
              className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[#22b3e8]/45 bg-[#111c34] shadow-2xl transition hover:-translate-y-1 hover:border-[#22b3e8]"
            >
              <HdCarousel
                slides={RETAIL_SLIDES}
                lang={lang}
                intervalMs={4100}
                heightClass="h-64 sm:h-72"
                roundedClass="rounded-none"
                badge={
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22b3e8] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0e1b33] shadow">
                    <HomeIcon className="h-3.5 w-3.5" /> Home &amp; Retail Shop
                  </span>
                }
              />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl font-extrabold text-white group-hover:text-[#22b3e8]">
                  {t.hero.pathRetailTitle}
                </h2>
                <p className="mt-2 text-sm text-slate-300">{t.hero.pathRetailSub}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-700 pt-4">
                  <span className="text-xs font-semibold text-[#7bd3f6]">
                    8 Brands • Putty • Cement • Dr. Fixit • Tools
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[#22b3e8]">
                    {t.hero.explorePath} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 md:grid-cols-4">
          {t.trust.map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-2xl font-extrabold text-[#173460] dark:text-[#f6911d] sm:text-3xl">
                {item.value}
              </div>
              <div className="text-xs font-medium text-[var(--text-secondary)]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ALL 8 RETAIL BRANDS (Dedicated Separate Pages) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#e07d00] dark:text-[#f6911d]">
              {t.sections.brandsEyebrow}
            </div>
            <h2 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)]">
              {t.sections.brandsTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
              {t.sections.brandsSub}
            </p>
          </div>
          <Link href="/retail" className="inline-flex items-center gap-1 text-sm font-bold text-[#173460] hover:underline dark:text-[#22b3e8]">
            {t.actions.viewAll} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {RETAIL_BRANDS.map((b) => (
            <Link
              key={b.slug}
              href={`/brands/${b.slug}`}
              className="raja-card group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="h-2.5 w-full" style={{ backgroundColor: b.color }} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-extrabold text-[var(--text-primary)] group-hover:text-[#e07d00] dark:group-hover:text-[#f6911d]">
                  {lang === "hi" ? b.nameHi : b.name}
                </h3>
                <p className="mt-1 flex-1 text-xs text-[var(--text-secondary)]">
                  {lang === "hi" ? b.taglineHi : b.taglineEn}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#173460] dark:text-[#22b3e8]">
                  {t.actions.viewProduct} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. RAILWAY & INDUSTRIAL CORE PRODUCTS (6 Cards, ZERO ₹ Prices) */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#8c2181] dark:text-[#e592dd]">
                {t.sections.railwayEyebrow}
              </div>
              <h2 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)]">
                {t.sections.railwayTitle}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                {t.sections.railwaySub}
              </p>
            </div>
            <Link href="/railway-paints" className="inline-flex items-center gap-1 text-sm font-bold text-[#173460] hover:underline dark:text-[#f6911d]">
              {t.actions.viewAll} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RAILWAY_PRODUCTS.map((p) => (
              <div key={p.slug} className="raja-card group flex flex-col overflow-hidden rounded-2xl">
                <Link href={`/products/${p.slug}`} className="relative h-48 overflow-hidden bg-[#0e1b33]">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#8c2181] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                    {lang === "hi" ? p.badgeHi : p.badgeEn}
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {p.role} • {p.packs}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#e07d00] dark:text-[#f6911d]">
                    {p.brand}
                  </div>
                  <Link href={`/products/${p.slug}`}>
                    <h3 className="mt-1 text-base font-extrabold text-[var(--text-primary)] group-hover:text-[#e07d00] dark:group-hover:text-[#f6911d]">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="mt-1.5 flex-1 text-xs text-[var(--text-secondary)]">
                    {lang === "hi" ? p.summaryHi : p.summaryEn}
                  </p>
                  <div className="mt-4 flex gap-2 border-t border-[var(--border-subtle)] pt-4">
                    <Link
                      href={`/products/${p.slug}`}
                      className="flex-1 rounded-xl border border-[var(--border-subtle)] py-2 text-center text-xs font-bold text-[var(--text-primary)] hover:border-[#f6911d]"
                    >
                      {t.actions.viewProduct}
                    </Link>
                    <Link
                      href={`/contact?product=${encodeURIComponent(p.name)}`}
                      className="btn-orange flex-1 rounded-xl py-2 text-center text-xs"
                    >
                      {t.actions.getQuote}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE H A RAJA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="mb-10 text-center text-3xl font-extrabold text-[var(--text-primary)]">
          {t.sections.whyTitle}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[Award, Layers, ShieldCheck, Truck].map((Icon, idx) => {
            const item = t.sections.whyItems[idx];
            return (
              <div key={item.t} className="raja-card rounded-2xl p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173460] text-[#f6911d]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-extrabold text-[var(--text-primary)]">{item.t}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{item.d}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5b. FREE COLOUR MAGAZINES (378 PAGES + 23 INSTAGRAM REELS) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="raja-card overflow-hidden rounded-3xl border-2 border-[#f6911d]/35 p-6 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#8c2181] dark:text-[#e592dd]">
                {lang === "hi" ? "फ़्री डिजिटल कलर मैगज़ीन" : "Free Digital Colour Magazines"}
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                {lang === "hi"
                  ? "3 कलर मैगज़ीन (378 पेज) • डाउनलोड करें"
                  : "3 Colour Magazines (378 Pages) • Free Download"}
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {lang === "hi"
                  ? "एक्सटीरियर व इंटीरियर कलर कॉम्बिनेशन देखें — अंदर 23 क्लिकेबल Instagram वीडियो रील्स और 150 WhatsApp लिंक शामिल हैं।"
                  : "Browse exterior & interior colour combinations featuring 23 clickable Instagram video reels and 150 WhatsApp enquiry links."}
              </p>
              <Link
                href="/magazines"
                className="btn-orange mt-5 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm"
              >
                {lang === "hi" ? "मैगज़ीन देखें और डाउनलोड करें" : "Open & Download Magazines"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3 lg:col-span-6">
              {MAGAZINES.map((mag) => (
                <Link
                  key={mag.id}
                  href="/magazines"
                  className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0e1b33] shadow"
                >
                  <img
                    src={mag.cover}
                    alt={mag.titleEn}
                    className="h-40 w-full object-cover object-top transition duration-300 group-hover:scale-105 sm:h-48"
                  />
                  <div className="px-2 py-1.5 text-center text-[10px] font-bold text-[#ffd195]">
                    {mag.pages} Pages
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CERTIFICATIONS, VIDEOS & DELIVERY STRIP */}
      <section className="navy-grid-bg py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#f6911d]">
              {t.sections.certsEyebrow}
            </div>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">{t.sections.certsTitle}</h2>
            <p className="mt-2 text-sm text-slate-300">{t.certSeparationText}</p>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:max-w-lg">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-white p-1.5">
                <img src={COMPANY.iso.image} alt="ISO 9001:2015 Certificate" className="h-32 w-full rounded-lg object-cover" />
              </div>
              <div className="overflow-hidden rounded-xl border border-white/15 bg-white p-1.5">
                <img src={COMPANY.udyam.image} alt="Udyam Registration Certificate" className="h-32 w-full rounded-lg object-cover" />
              </div>
            </div>
            <Link href="/certifications" className="btn-orange mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm">
              <Play className="h-4 w-4" />
              {lang === "hi" ? "प्रमाणपत्र और वीडियो देखें" : "View Certificates & Videos"}
            </Link>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#22b3e8]">
              <MapPin className="h-4 w-4" /> {t.sections.deliveryEyebrow}
            </div>
            <h3 className="mt-2 text-xl font-extrabold">{t.sections.deliveryTitle}</h3>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {COMPANY.dispatchStates.map((st) => (
                <div key={st.en} className="rounded-xl border border-white/10 bg-[#0e1b33]/70 px-3 py-2 text-xs text-slate-200">
                  • {lang === "hi" ? st.hi : st.en}
                </div>
              ))}
            </div>
            <Link
              href="/delivery"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#22b3e8]/60 py-3 text-xs font-bold text-[#7bd3f6] hover:bg-[#22b3e8]/15"
            >
              {t.actions.checkPincode} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="mb-8 text-center text-3xl font-extrabold text-[var(--text-primary)]">
          {t.sections.faqTitle}
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="raja-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    {lang === "hi" ? faq.qHi : faq.qEn}
                  </span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-[#f6911d] transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--border-subtle)] px-5 py-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {lang === "hi" ? faq.aHi : faq.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
