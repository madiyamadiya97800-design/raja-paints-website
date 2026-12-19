"use client";

import React, { useState } from "react";
import { ShieldCheck, Play, X, FileCheck2 } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { COMPANY } from "@/lib/businessData";

export default function CertificationsPage() {
  const { t, lang } = useApp();
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#e07d00] dark:text-[#f6911d]">
          <ShieldCheck className="h-3.5 w-3.5" /> {t.sections.certsEyebrow}
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {t.sections.certsTitle}
        </h1>
      </div>

      {/* Transparency Notice: Our Certs vs Principals' Approvals */}
      <div className="mb-8 rounded-2xl border-l-4 border-l-[#f6911d] bg-[#f6911d]/10 p-5 text-sm">
        <div className="font-bold text-[var(--text-primary)]">{t.certSeparationTitle}</div>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">{t.certSeparationText}</p>
      </div>

      {/* Real Certificates */}
      <h2 className="mb-4 text-xl font-extrabold text-[var(--text-primary)]">
        {lang === "hi" ? "1. हमारे अपने प्रमाणपत्र (M/S H. A. RAJA)" : "1. Our Certifications (M/S H. A. RAJA)"}
      </h2>
      <div className="mb-12 grid gap-6 md:grid-cols-2">
        {/* ISO 9001:2015 */}
        <div className="raja-card overflow-hidden rounded-3xl">
          <button
            type="button"
            onClick={() => setLightbox({ src: COMPANY.iso.image, title: "ISO 9001:2015 Certificate" })}
            className="block w-full bg-white p-3"
          >
            <img src={COMPANY.iso.image} alt="ISO 9001:2015 Certificate" className="h-64 w-full rounded-xl object-contain" />
          </button>
          <div className="p-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#173460]/10 px-3 py-0.5 text-[11px] font-bold text-[#173460] dark:bg-[#f6911d]/15 dark:text-[#f6911d]">
              <FileCheck2 className="h-3.5 w-3.5" /> {COMPANY.iso.standard}
            </div>
            <h3 className="mt-2 text-lg font-extrabold text-[var(--text-primary)]">
              Certificate No: {COMPANY.iso.number}
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Issuer: {COMPANY.iso.issuer} • Valid: {COMPANY.iso.validFrom} –{" "}
              {lang === "hi" ? COMPANY.iso.validTillHi : COMPANY.iso.validTill}
            </p>
          </div>
        </div>

        {/* Udyam */}
        <div className="raja-card overflow-hidden rounded-3xl">
          <button
            type="button"
            onClick={() => setLightbox({ src: COMPANY.udyam.image, title: "Udyam Registration Certificate" })}
            className="block w-full bg-white p-3"
          >
            <img src={COMPANY.udyam.image} alt="Udyam Registration Certificate" className="h-64 w-full rounded-xl object-contain" />
          </button>
          <div className="p-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#22b3e8]/15 px-3 py-0.5 text-[11px] font-bold text-[#005e90] dark:text-[#7bd3f6]">
              <FileCheck2 className="h-3.5 w-3.5" /> MSME / UDYAM
            </div>
            <h3 className="mt-2 text-lg font-extrabold text-[var(--text-primary)]">
              {COMPANY.udyam.number}
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Category: {COMPANY.udyam.category} • Registered:{" "}
              {lang === "hi" ? COMPANY.udyam.registeredOnHi : COMPANY.udyam.registeredOn}
            </p>
          </div>
        </div>
      </div>

      {/* Real MP4 Videos */}
      <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold text-[var(--text-primary)]">
        <Play className="h-5 w-5 text-[#f6911d]" />
        {lang === "hi" ? "2. ब्रांड फ़िल्म और वीडियो" : "2. Brand Film & Videos"}
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="raja-card overflow-hidden rounded-3xl p-4">
          <video
            controls
            preload="metadata"
            poster={COMPANY.brandFilm.poster}
            className="w-full rounded-2xl bg-[#0e1b33]"
          >
            <source src={COMPANY.brandFilm.video} type="video/mp4" />
          </video>
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
            {lang === "hi" ? "राजा पेंट्स — सप्लाई नेटवर्क फ़िल्म" : "Raja Paints — Supply Network Film"}
          </h3>
        </div>
        <div className="raja-card overflow-hidden rounded-3xl p-4">
          <video
            controls
            preload="metadata"
            poster={COMPANY.udyam.videoPoster}
            className="w-full rounded-2xl bg-[#0e1b33]"
          >
            <source src={COMPANY.udyam.video} type="video/mp4" />
          </video>
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
            {lang === "hi" ? "Udyam Registration वीडियो" : "Udyam Registration Video"}
          </h3>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-white p-2" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close certificate preview"
              className="absolute right-3 top-3 rounded-full bg-[#0e1b33] p-2 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={lightbox.src} alt={lightbox.title} className="max-h-[84vh] w-auto rounded-xl" />
          </div>
        </div>
      )}
    </div>
  );
}
