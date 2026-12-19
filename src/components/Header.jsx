"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Phone,
  ShieldCheck,
  Languages,
  TrainFront,
  Home as HomeIcon,
} from "lucide-react";
import { useApp } from "./AppProviders";
import BrandLogo from "./BrandLogo";
import {
  COMPANY,
  RAILWAY_PRODUCTS,
  RETAIL_BRANDS,
  SHADES,
} from "@/lib/businessData";

export default function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme, lang, toggleLang, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  const searchResults = useMemo(() => {
    const query = q.trim().toLowerCase();
    const railwayMatches = RAILWAY_PRODUCTS.filter(
      (p) => !query || `${p.name} ${p.typeEn} ${p.useEn}`.toLowerCase().includes(query)
    ).slice(0, 4);
    const brandMatches = RETAIL_BRANDS.filter(
      (b) => !query || `${b.name} ${b.nameHi} ${b.taglineEn}`.toLowerCase().includes(query)
    ).slice(0, 4);
    const shadeMatches = query
      ? SHADES.filter((s) => `${s.name} ${s.code} ${s.brand}`.toLowerCase().includes(query)).slice(0, 4)
      : [];
    return { railwayMatches, brandMatches, shadeMatches };
  }, [q]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm">
      {/* Top Trust Utility Strip — Pure White */}
      <div className="border-b border-slate-100 bg-white text-[#173460]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6">
          <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap">
            <Link href="/railway-paints" className="inline-flex items-center gap-1 font-semibold hover:text-[#e07d00]">
              <TrainFront className="h-3 w-3 text-[#e07d00]" /> {t.nav.railway}
            </Link>
            <span className="text-slate-300">|</span>
            <Link href="/retail" className="inline-flex items-center gap-1 font-semibold hover:text-[#005e90]">
              <HomeIcon className="h-3 w-3 text-[#22b3e8]" /> {t.nav.retail}
            </Link>
            <span className="hidden text-slate-300 sm:inline">|</span>
            <Link
              href="/certifications"
              className="hidden items-center gap-1 font-semibold text-[#173460] hover:text-[#e07d00] sm:inline-flex"
            >
              <ShieldCheck className="h-3 w-3 text-[#e07d00]" /> ISO 9001:2015 • UDYAM
            </Link>
          </div>
          <a
            href={`tel:${COMPANY.phone}`}
            className="inline-flex shrink-0 items-center gap-1 font-bold text-[#0e1b33] hover:text-[#e07d00]"
          >
            <Phone className="h-3 w-3 text-[#e07d00]" /> {COMPANY.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main Sticky Header — Pure White */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 bg-white px-4 py-2.5 sm:px-6">
        {/* Real Raja Paints Logo (Locked Pure White + Dark Navy Rule) */}
        <Link href="/" className="shrink-0">
          <BrandLogo lang={lang} />
        </Link>

        {/* Desktop Mega Menu Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition ${
              isActive("/")
                ? "bg-[#173460]/10 text-[#0e1b33]"
                : "text-[#334155] hover:bg-slate-100 hover:text-[#0e1b33]"
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            href="/railway-paints"
            className={`rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition ${
              isActive("/railway-paints") || isActive("/products")
                ? "bg-[#173460]/10 text-[#0e1b33]"
                : "text-[#334155] hover:bg-slate-100 hover:text-[#0e1b33]"
            }`}
          >
            {t.nav.railway}
          </Link>
          <Link
            href="/retail"
            className={`rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition ${
              isActive("/retail")
                ? "bg-[#173460]/10 text-[#0e1b33]"
                : "text-[#334155] hover:bg-slate-100 hover:text-[#0e1b33]"
            }`}
          >
            {t.nav.retail}
          </Link>

          {/* 8 Brands Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setBrandsOpen(true)}
            onMouseLeave={() => setBrandsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setBrandsOpen((o) => !o)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition ${
                isActive("/brands")
                  ? "bg-[#173460]/10 text-[#0e1b33]"
                  : "text-[#334155] hover:bg-slate-100 hover:text-[#0e1b33]"
              }`}
            >
              {t.nav.brands} <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {brandsOpen && (
              <div className="absolute left-0 top-full w-[440px] pt-2">
                <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
                  {RETAIL_BRANDS.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/brands/${b.slug}`}
                      onClick={() => setBrandsOpen(false)}
                      className="rounded-xl p-2.5 transition hover:bg-slate-100"
                    >
                      <div className="text-xs font-bold text-[#0e1b33]">
                        {lang === "hi" ? b.nameHi : b.name}
                      </div>
                      <div className="truncate text-[10px] text-slate-600">
                        {lang === "hi" ? b.taglineHi : b.taglineEn}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {[
            { href: "/magazines", label: lang === "hi" ? "मैगज़ीन" : "Magazines" },
            { href: "/shades", label: t.nav.shades },
            { href: "/estimator", label: t.nav.estimator },
            { href: "/certifications", label: t.nav.certifications },
            { href: "/delivery", label: t.nav.delivery },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition ${
                isActive(l.href)
                  ? "bg-[#173460]/10 text-[#0e1b33]"
                  : "text-[#334155] hover:bg-slate-100 hover:text-[#0e1b33]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products and brands"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#173460] hover:border-[#f6911d]"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold text-[#173460] hover:border-[#f6911d]"
          >
            <Languages className="h-3.5 w-3.5 text-[#f6911d]" />
            <span>{lang === "en" ? "हिंदी" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#173460] hover:border-[#f6911d]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-[#e07d00]" /> : <Moon className="h-4 w-4 text-[#173460]" />}
          </button>

          <Link
            href="/contact"
            className="btn-orange hidden rounded-lg px-4 py-2 text-xs sm:inline-flex"
          >
            {t.nav.contact}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#173460] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="max-h-[78vh] overflow-y-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pb-6 pt-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {[
              { href: "/", label: t.nav.home },
              { href: "/railway-paints", label: t.nav.railway },
              { href: "/retail", label: t.nav.retail },
              { href: "/magazines", label: lang === "hi" ? "कलर मैगज़ीन (PDF)" : "Colour Magazines (PDF)" },
              { href: "/shades", label: t.nav.shades },
              { href: "/estimator", label: t.nav.estimator },
              { href: "/certifications", label: t.nav.certifications },
              { href: "/delivery", label: t.nav.delivery },
              { href: "/painters", label: t.nav.painters },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-[var(--border-subtle)] pt-2">
              <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#f6911d]">
                {t.nav.brands} (8)
              </div>
              <div className="grid grid-cols-2 gap-1">
                {RETAIL_BRANDS.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
                  >
                    {lang === "hi" ? b.nameHi : b.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-orange mt-3 rounded-xl py-2.5 text-center text-sm"
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>
      )}

      {/* Smart Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-start justify-center bg-black/65 p-4 pt-16 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#f6911d]/50 bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
              <Search className="h-5 w-5 text-[#f6911d]" />
              <input
                autoFocus
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none"
              />
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X className="h-5 w-5 text-[var(--text-secondary)]" />
              </button>
            </div>
            <div className="max-h-[62vh] space-y-4 overflow-y-auto p-4">
              {searchResults.railwayMatches.length > 0 && (
                <div>
                  <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#f6911d]">
                    Railway &amp; Industrial
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {searchResults.railwayMatches.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] p-2 hover:border-[#f6911d]"
                      >
                        <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-[var(--text-primary)]">{p.name}</div>
                          <div className="text-[10px] text-[var(--text-secondary)]">{p.role}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {searchResults.brandMatches.length > 0 && (
                <div>
                  <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#22b3e8]">
                    Retail Brands
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {searchResults.brandMatches.map((b) => (
                      <Link
                        key={b.slug}
                        href={`/brands/${b.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold hover:border-[#f6911d]"
                      >
                        {lang === "hi" ? b.nameHi : b.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {searchResults.shadeMatches.length > 0 && (
                <div>
                  <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#8c2181] dark:text-[#d88ad1]">
                    Shades
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {searchResults.shadeMatches.map((s) => (
                      <Link
                        key={s.code}
                        href="/shades"
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] p-2 hover:border-[#f6911d]"
                      >
                        <span className="h-7 w-7 rounded-md border border-black/15" style={{ backgroundColor: s.hex }} />
                        <div className="text-xs">
                          <div className="font-bold text-[var(--text-primary)]">{s.name}</div>
                          <div className="text-[10px] text-[var(--text-secondary)]">{s.code} • {s.brand}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
