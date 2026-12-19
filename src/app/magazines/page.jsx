"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Download,
  ExternalLink,
  Instagram,
  Play,
  X,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/components/AppProviders";
import {
  MAGAZINES,
  INSTAGRAM_REELS,
  INSTAGRAM_PROFILE,
  VIDEO_GUIDE_URL,
} from "@/lib/magazinesData";

export default function MagazinesPage() {
  const { lang } = useApp();
  const [viewerMag, setViewerMag] = useState(null);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#8c2181] dark:text-[#e592dd]">
            <BookOpen className="h-3.5 w-3.5" />
            {lang === "hi" ? "डिजिटल कलर मैगज़ीन" : "Digital Colour Magazines"}
          </div>
          <h1 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            {lang === "hi"
              ? "3 फ़्री कलर मैगज़ीन (378 पेज) और वीडियो रील्स"
              : "3 Free Colour Magazines (378 Pages) & Video Reels"}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-[var(--text-secondary)]">
            {lang === "hi"
              ? "हर मैगज़ीन को ऑनलाइन पढ़ें, पूरा PDF खोलें (ताकि अंदर के सभी Instagram वीडियो और WhatsApp लिंक क्लिकेबल रहें), या सीधे अपने फ़ोन में डाउनलोड करें।"
              : "Read online, open the full native PDF (so every embedded Instagram video & WhatsApp link stays 100% clickable), or download directly to your phone."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={INSTAGRAM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8c2181] to-[#e07d00] px-4 py-2.5 text-xs font-bold text-white shadow transition hover:opacity-95"
          >
            <Instagram className="h-4 w-4" />
            @rajapaints_khandwa
          </a>
          <a
            href={VIDEO_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[#f6911d]"
          >
            <Play className="h-4 w-4 text-[#f6911d]" />
            {lang === "hi" ? "वीडियो गाइड खोलें" : "Video Guide"} ↗
          </a>
        </div>
      </div>

      {/* Tip Banner for Clickable PDF Links */}
      <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#22b3e8]/40 bg-[#22b3e8]/10 px-4 py-3 text-xs text-[var(--text-primary)]">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#005e90] dark:text-[#22b3e8]" />
        <span>
          {lang === "hi" ? (
            <>
              <strong>टिप:</strong> PDF के अंदर दिए <strong>Instagram वीडियो लिंक</strong> और <strong>WhatsApp लिंक</strong> सीधे चलाने के लिए{" "}
              <strong>“पूरा PDF खोलें ↗”</strong> दबाएँ (या डाउनलोड करके खोलें)। नीचे सभी <strong>23 Instagram रील्स</strong> के सीधे बटन भी दिए हैं।
            </>
          ) : (
            <>
              <strong>Tip:</strong> For one-tap clickable <strong>Instagram video</strong> &amp; <strong>WhatsApp links</strong> inside the PDFs, click{" "}
              <strong>&ldquo;Open Full PDF ↗&rdquo;</strong> (or download). All <strong>23 Instagram reels</strong> are also linked directly below!
            </>
          )}
        </span>
      </div>

      {/* 3 Real Magazine Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {MAGAZINES.map((mag) => (
          <div key={mag.id} className="raja-card group flex flex-col overflow-hidden rounded-3xl">
            {/* Real PDF Cover Thumbnail */}
            <div className="relative h-72 overflow-hidden bg-[#0e1b33]">
              <img
                src={mag.cover}
                alt={mag.titleEn}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-[#8c2181] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                {lang === "hi" ? mag.typeHi : mag.typeEn}
              </span>
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-white">
                <span className="rounded-full bg-black/55 px-2.5 py-0.5 backdrop-blur-sm">
                  {mag.pages} Pages
                </span>
                <span className="rounded-full bg-black/55 px-2.5 py-0.5 backdrop-blur-sm">
                  {mag.sizeMB}
                </span>
                {mag.reelCount > 0 && (
                  <span className="rounded-full bg-[#f6911d] px-2.5 py-0.5 font-bold text-[#0e1b33]">
                    ▶ {mag.reelCount} Reels
                  </span>
                )}
                {mag.waLinks > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#25D366] px-2.5 py-0.5 font-bold text-white">
                    <MessageCircle className="h-3 w-3" /> {mag.waLinks} WA Links
                  </span>
                )}
              </div>
            </div>

            {/* Info & Actions */}
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                {lang === "hi" ? mag.titleHi : mag.titleEn}
              </h2>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {lang === "hi" ? mag.summaryHi : mag.summaryEn}
              </p>

              <div className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setViewerMag(mag)}
                    className="btn-navy inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {lang === "hi" ? "यहीं पढ़ें" : "Read Here"}
                  </button>
                  <a
                    href={mag.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-orange inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {lang === "hi" ? "पूरा PDF" : "Open Full"}
                  </a>
                </div>
                <a
                  href={mag.file}
                  download={mag.downloadName}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] py-2.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[#f6911d] hover:text-[#e07d00]"
                >
                  <Download className="h-3.5 w-3.5" />
                  {lang === "hi" ? `PDF डाउनलोड करें (${mag.sizeMB})` : `Download PDF (${mag.sizeMB})`}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* All 23 Extracted Instagram Video Reels — Direct One-Tap Links! */}
      <section className="navy-grid-bg mt-14 rounded-3xl p-6 text-white sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#f6911d]">
              <Instagram className="h-4 w-4" />
              {lang === "hi" ? "मैगज़ीन से निकाले गए सीधे वीडियो लिंक" : "Direct Video Links from Magazines"}
            </div>
            <h2 className="mt-1 text-2xl font-extrabold">
              {lang === "hi"
                ? `सभी ${INSTAGRAM_REELS.length} Instagram वीडियो रील्स`
                : `All ${INSTAGRAM_REELS.length} Instagram Video Reels`}
            </h2>
          </div>
          <a
            href={INSTAGRAM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-orange inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
          >
            <Instagram className="h-4 w-4" /> Follow @rajapaints_khandwa
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {INSTAGRAM_REELS.map((reel) => (
            <a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-3.5 transition hover:-translate-y-0.5 hover:border-[#f6911d] hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8c2181] to-[#f6911d] text-white">
                  <Play className="h-4 w-4 fill-white" />
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#f6911d]" />
              </div>
              <div className="mt-3">
                <div className="text-xs font-bold text-white">
                  {lang === "hi" ? `वीडियो रील #${reel.id}` : `Video Reel #${reel.id}`}
                </div>
                <div className="truncate text-[10px] text-slate-300">{reel.source}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Inline PDF Viewer Modal */}
      {viewerMag && (
        <div
          className="fixed inset-0 z-[1100] flex flex-col bg-black/85 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setViewerMag(null)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl flex-1 flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0e1b33] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 px-4 py-3 text-white">
              <div className="min-w-0">
                <div className="truncate text-sm font-bold">
                  {lang === "hi" ? viewerMag.titleHi : viewerMag.titleEn}
                </div>
                <div className="text-[11px] text-slate-300">
                  {viewerMag.pages} Pages • {viewerMag.sizeMB}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={viewerMag.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-orange inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open Full Tab
                </a>
                <a
                  href={viewerMag.file}
                  download={viewerMag.downloadName}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-500 px-3 py-1.5 text-xs font-semibold hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
                <button
                  type="button"
                  onClick={() => setViewerMag(null)}
                  aria-label="Close PDF viewer"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <object
              data={`${viewerMag.file}#toolbar=1&navpanes=0`}
              type="application/pdf"
              className="h-full w-full flex-1 bg-slate-900"
            >
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center text-white">
                <BookOpen className="h-12 w-12 text-[#f6911d]" />
                <p className="max-w-md text-sm text-slate-300">
                  {lang === "hi"
                    ? "आपके ब्राउज़र में इनलाइन PDF प्रीव्यू उपलब्ध नहीं है। नीचे से सीधा PDF खोलें या डाउनलोड करें।"
                    : "Inline PDF preview is not supported in this browser. Open or download the full PDF below."}
                </p>
                <div className="flex gap-3">
                  <a href={viewerMag.file} target="_blank" rel="noopener noreferrer" className="btn-orange rounded-xl px-5 py-2.5 text-xs">
                    Open Full PDF ↗
                  </a>
                  <a href={viewerMag.file} download={viewerMag.downloadName} className="rounded-xl border border-white/30 px-5 py-2.5 text-xs font-bold">
                    Download PDF
                  </a>
                </div>
              </div>
            </object>
          </div>
        </div>
      )}
    </div>
  );
}
