"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText, MessageCircle, ShieldCheck } from "lucide-react";
import { useApp } from "./AppProviders";
import { COMPANY } from "@/lib/businessData";

export default function ProductDetailClient({ product, others }) {
  const { t, lang } = useApp();
  const waMsg = encodeURIComponent(
    `Hello H A RAJA (Raja Paints), please share quotation & latest TDS for: ${product.name}`
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/railway-paints" className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[#f6911d]">
        <ArrowLeft className="h-4 w-4" /> {t.nav.railway}
      </Link>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#0e1b33] shadow-xl">
            <img src={product.image} alt={product.name} className="h-80 w-full object-cover sm:h-96" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#8c2181] px-3 py-1 text-[11px] font-bold uppercase text-white">
              {lang === "hi" ? product.badgeHi : product.badgeEn}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
              {product.brand} • {product.role}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-[var(--text-primary)]">{product.name}</h1>
          <p className="mt-1 text-sm font-semibold text-[#e07d00] dark:text-[#f6911d]">
            {lang === "hi" ? product.typeHi : product.typeEn}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            {lang === "hi" ? product.summaryHi : product.summaryEn}
          </p>

          <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-4 text-xs">
            <strong>{lang === "hi" ? "मुख्य उपयोग:" : "Typical Applications:"}</strong>{" "}
            {lang === "hi" ? product.useHi : product.useEn}
          </div>

          {/* Specs Grid */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="raja-card rounded-xl px-4 py-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">{k}</div>
                <div className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">{v}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-[#f6911d]/40 bg-[#f6911d]/10 px-4 py-2.5 text-xs text-[var(--text-primary)]">
            <ShieldCheck className="mr-1.5 inline h-4 w-4 text-[#f6911d]" />
            {t.noPricePolicy}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/contact?product=${encodeURIComponent(product.name)}`}
              className="btn-orange inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm"
            >
              <FileText className="h-4 w-4" /> {t.actions.requestTds}
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${waMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" /> {t.actions.whatsapp}
            </a>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mt-14">
        <h2 className="mb-5 text-xl font-extrabold text-[var(--text-primary)]">
          {lang === "hi" ? "अन्य रेलवे प्रोडक्ट्स" : "Other Railway Products"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/products/${o.slug}`} className="raja-card rounded-2xl p-4">
              <div className="text-[10px] font-bold uppercase text-[#f6911d]">{o.role}</div>
              <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">{o.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
