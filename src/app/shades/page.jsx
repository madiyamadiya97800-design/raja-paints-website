"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Palette, Search, AlertCircle } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { SHADES } from "@/lib/businessData";

const FILTERS = ["All", "Asian Paints", "Dulux", "Dr. Fixit", "IS / Railway Shades"];

export default function ShadesPage() {
  const { t, lang, showToast } = useApp();
  const [brand, setBrand] = useState("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    return SHADES.filter((s) => {
      if (brand !== "All" && s.brand !== brand) return false;
      if (query && !`${s.name} ${s.code} ${s.brand} ${s.group}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [brand, q]);

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast(lang === "hi" ? `कोड ${code} कॉपी हुआ!` : `Copied code ${code}`);
    } catch {}
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#8c2181] dark:text-[#e592dd]">
          <Palette className="h-3.5 w-3.5" /> {t.nav.shades}
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {lang === "hi" ? "ब्रांड और IS / रेलवे शेड कार्ड" : "Brand & IS / Railway Shade Cards"}
        </h1>
      </div>

      {/* Physical Shade Card Notice (policy rule!) */}
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#f6911d]/40 bg-[#f6911d]/10 px-4 py-3 text-xs text-[var(--text-primary)]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e07d00]" />
        <span>{t.shadeNotice}</span>
      </div>

      {/* Filters */}
      <div className="raja-card mb-8 flex flex-col gap-3 rounded-2xl p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setBrand(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                brand === f
                  ? "btn-orange"
                  : "border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#f6911d]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative md:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f6911d]" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={lang === "hi" ? "कोड या रंग खोजें..." : "Search code or name..."}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] py-2 pl-9 pr-3 text-xs outline-none focus:border-[#f6911d]"
          />
        </div>
      </div>

      {/* Swatches Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {list.map((sh) => (
          <div key={`${sh.brand}-${sh.code}`} className="raja-card group overflow-hidden rounded-2xl">
            <button
              type="button"
              onClick={() => copyCode(sh.code)}
              className="block h-28 w-full border-b border-black/10 transition group-hover:brightness-95"
              style={{ backgroundColor: sh.hex }}
              title="Click to copy shade code"
            />
            <div className="p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#e07d00] dark:text-[#f6911d]">
                {sh.brand === "IS / Railway Shades" ? "IS / Railway" : sh.brand}
              </div>
              <div className="mt-0.5 truncate text-xs font-bold text-[var(--text-primary)]">{sh.name}</div>
              <div className="mt-1 flex items-center justify-between">
                <span className="font-mono text-[10px] text-[var(--text-secondary)]">{sh.code}</span>
                <Link
                  href={`/contact?product=${encodeURIComponent(`${sh.brand} — ${sh.name} (${sh.code})`)}`}
                  className="text-[10px] font-bold text-[#173460] hover:underline dark:text-[#22b3e8]"
                >
                  RFQ →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
