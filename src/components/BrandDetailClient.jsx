"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, FileText, ShieldCheck } from "lucide-react";
import { useApp } from "./AppProviders";
import { COMPANY, RETAIL_BRANDS, SHADES } from "@/lib/businessData";

export default function BrandDetailClient({ brand }) {
  const { t, lang } = useApp();
  const brandShades = SHADES.filter((s) =>
    s.brand.toLowerCase().includes(brand.name.split(" ")[0].toLowerCase())
  );

  const waText = encodeURIComponent(
    `Hello H A RAJA (Raja Paints), I need a quotation for ${brand.name} products.`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link href="/retail" className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[#f6911d]">
        <ArrowLeft className="h-4 w-4" /> {t.nav.retail}
      </Link>

      {/* Brand Hero */}
      <div className="mb-10 grid items-center gap-8 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg lg:grid-cols-12">
        <div className="p-6 sm:p-10 lg:col-span-7">
          <div className="mb-3 h-1.5 w-16 rounded-full" style={{ backgroundColor: brand.color }} />
          <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            {lang === "hi" ? brand.nameHi : brand.name}
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#e07d00] dark:text-[#f6911d]">
            {lang === "hi" ? brand.taglineHi : brand.taglineEn}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            {lang === "hi" ? brand.introHi : brand.introEn}
          </p>
          <div className="mt-5 rounded-xl border border-[#f6911d]/35 bg-[#f6911d]/10 px-4 py-2.5 text-xs text-[var(--text-primary)]">
            <ShieldCheck className="mr-1.5 inline h-4 w-4 text-[#f6911d]" />
            {t.noPricePolicy}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/contact?product=${encodeURIComponent(brand.name)}`}
              className="btn-orange inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm"
            >
              <FileText className="h-4 w-4" /> {t.actions.getQuote}
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" /> {t.actions.whatsapp}
            </a>
          </div>
        </div>
        <div className="h-64 lg:col-span-5 lg:h-full">
          <img src={brand.image} alt={brand.name} className="h-full w-full object-cover" />
        </div>
      </div>

      {/* Product Groups */}
      <div className="space-y-10">
        {brand.groups.map((grp) => (
          <section key={grp.titleEn}>
            <h2 className="mb-4 text-xl font-extrabold text-[var(--text-primary)]">
              {lang === "hi" ? grp.titleHi : grp.titleEn}
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {grp.items.map((item) => (
                <div key={item.name} className="raja-card flex flex-col rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#173460]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#173460] dark:bg-[#f6911d]/15 dark:text-[#f6911d]">
                      {lang === "hi" ? item.tierHi : item.tierEn}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {item.packs}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-[var(--text-primary)]">{item.name}</h3>
                  <p className="mt-1.5 flex-1 text-xs text-[var(--text-secondary)]">
                    {lang === "hi" ? item.descHi : item.descEn}
                  </p>
                  <Link
                    href={`/contact?product=${encodeURIComponent(item.name)}`}
                    className="btn-orange mt-4 rounded-xl py-2 text-center text-xs"
                  >
                    {t.actions.getQuote}
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Brand Shade Card Swatches (when available) */}
      {brandShades.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-2 text-xl font-extrabold text-[var(--text-primary)]">
            {lang === "hi" ? "शेड कार्ड झलक" : "Shade Card Preview"}
          </h2>
          <p className="mb-4 text-xs text-[var(--text-secondary)]">{t.shadeNotice}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {brandShades.map((sh) => (
              <div key={sh.code} className="raja-card overflow-hidden rounded-xl">
                <div className="h-20 w-full border-b border-black/10" style={{ backgroundColor: sh.hex }} />
                <div className="p-2.5">
                  <div className="truncate text-xs font-bold text-[var(--text-primary)]">{sh.name}</div>
                  <div className="font-mono text-[10px] text-[var(--text-secondary)]">{sh.code}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Switch to Other 7 Brands */}
      <section className="mt-14 border-t border-[var(--border-subtle)] pt-8">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          {lang === "hi" ? "अन्य उपलब्ध ब्रांड्स" : "Explore Other Stocked Brands"}
        </div>
        <div className="flex flex-wrap gap-2">
          {RETAIL_BRANDS.filter((b) => b.slug !== brand.slug).map((b) => (
            <Link
              key={b.slug}
              href={`/brands/${b.slug}`}
              className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-semibold hover:border-[#f6911d]"
            >
              {lang === "hi" ? b.nameHi : b.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
