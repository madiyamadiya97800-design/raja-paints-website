"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, FileText, ShieldCheck } from "lucide-react";
import { useApp } from "./AppProviders";
import BrandLogo from "./BrandLogo";
import { COMPANY, RETAIL_BRANDS } from "@/lib/businessData";

export default function Footer() {
  const { t, lang } = useApp();

  return (
    <>
      <footer className="border-t border-slate-200 bg-[#0e1b33] text-slate-300">
        {/* Top Pure-White Brand Strip — Matches Header (Permanent Logo Lock Rule) */}
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-5 sm:flex-row sm:items-center sm:px-6">
            <Link href="/" className="shrink-0">
              <BrandLogo
                lang={lang}
                size="lg"
                subtitleSuffix={lang === "hi" ? "• 1993 से" : "• EST. 1993"}
              />
            </Link>
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#173460]/25 bg-[#173460]/5 px-3 py-1 font-bold text-[#0e1b33]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#e07d00]" /> ISO 9001:2015
              </span>
              <span className="rounded-full border border-[#173460]/25 bg-[#173460]/5 px-3 py-1 font-bold text-[#173460]">
                {COMPANY.udyam.number}
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 md:pb-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Address / About */}
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-[#f6911d]">
                {lang === "hi" ? "हमारा पता" : "Showroom"}
              </h3>
              <p className="text-xs leading-relaxed text-slate-300">
                {lang === "hi" ? COMPANY.addressHi : COMPANY.addressEn}
              </p>
              <p className="mt-2 text-[11px] text-slate-400">
                {lang === "hi" ? COMPANY.hoursHi : COMPANY.hoursEn}
              </p>
            </div>

            {/* Sections */}
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-[#f6911d]">
                {lang === "hi" ? "मुख्य पेज" : "Explore"}
              </h3>
              <ul className="space-y-2 text-xs">
                <li><Link href="/railway-paints" className="hover:text-[#f6911d]">{t.nav.railway}</Link></li>
                <li><Link href="/retail" className="hover:text-[#f6911d]">{t.nav.retail}</Link></li>
                <li><Link href="/magazines" className="hover:text-[#f6911d]">{lang === "hi" ? "कलर मैगज़ीन (PDF)" : "Colour Magazines (PDF)"}</Link></li>
                <li><Link href="/shades" className="hover:text-[#f6911d]">{t.nav.shades}</Link></li>
                <li><Link href="/estimator" className="hover:text-[#f6911d]">{t.nav.estimator}</Link></li>
                <li><Link href="/certifications" className="hover:text-[#f6911d]">{t.nav.certifications}</Link></li>
                <li><Link href="/delivery" className="hover:text-[#f6911d]">{t.nav.delivery}</Link></li>
                <li><Link href="/painters" className="hover:text-[#f6911d]">{t.nav.painters}</Link></li>
              </ul>
            </div>

            {/* 8 Brands */}
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-[#f6911d]">
                {t.nav.brands} (8)
              </h3>
              <ul className="grid grid-cols-1 gap-1.5 text-xs">
                {RETAIL_BRANDS.map((b) => (
                  <li key={b.slug}>
                    <Link href={`/brands/${b.slug}`} className="hover:text-[#f6911d]">
                      {lang === "hi" ? b.nameHi : b.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-[#f6911d]">
                {lang === "hi" ? "संपर्क सूत्र" : "Contact"}
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#f6911d]" />
                  <a href={`tel:${COMPANY.phone}`} className="font-semibold text-white hover:text-[#f6911d]">
                    {COMPANY.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#f6911d]" />
                  <span>{COMPANY.email}</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f6911d]" />
                  <span>{lang === "hi" ? COMPANY.hoursHi : COMPANY.hoursEn}</span>
                </li>
              </ul>
              <p className="mt-4 rounded-xl border border-slate-700 bg-slate-900/60 p-2.5 text-[10px] leading-relaxed text-slate-400">
                {t.noPricePolicy}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800 pt-5 text-[11px] text-slate-500 sm:flex-row">
            <span>© {new Date().getFullYear()} {COMPANY.legalName} ({COMPANY.brandName}).</span>
            <span>{COMPANY.udyam.number} • ISO: {COMPANY.iso.number}</span>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
          lang === "hi"
            ? "नमस्ते! मुझे राजा पेंट्स (खंडवा) से पेंट कोटेशन की जानकारी चाहिए।"
            : "Hello! I would like a paint quotation from H A RAJA (Raja Paints), Khandwa."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-[900] hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-xl transition hover:scale-105 md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" /> WhatsApp
      </a>

      {/* Mobile Sticky Bottom Bar (Call | WhatsApp | Quote) */}
      <div className="fixed bottom-0 left-0 right-0 z-[900] grid grid-cols-3 border-t border-slate-700 bg-[#0e1b33] text-xs font-bold text-white shadow-2xl md:hidden">
        <a href={`tel:${COMPANY.phone}`} className="flex items-center justify-center gap-1.5 py-3 hover:bg-slate-800">
          <Phone className="h-4 w-4 text-[#22b3e8]" /> {t.actions.call}
        </a>
        <a
          href={`https://wa.me/${COMPANY.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-[#25D366] py-3 text-white"
        >
          <MessageCircle className="h-4 w-4" /> {t.actions.whatsapp}
        </a>
        <Link href="/contact" className="btn-orange flex items-center justify-center gap-1.5 py-3 text-xs">
          <FileText className="h-4 w-4" /> {lang === "hi" ? "कोटेशन" : "Quote"}
        </Link>
      </div>
    </>
  );
}
