"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Truck, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { COMPANY } from "@/lib/businessData";

const KhandwaMap = dynamic(() => import("@/components/KhandwaMap"), {
  ssr: false,
  loading: () => <div className="flex h-[360px] items-center justify-center rounded-2xl bg-[var(--bg-muted)] text-xs">Loading map...</div>,
});

export default function DeliveryPage() {
  const { lang } = useApp();
  const [pin, setPin] = useState("");
  const [result, setResult] = useState(null);

  const checkPin = (e) => {
    e.preventDefault();
    const p = pin.trim();
    if (!/^\d{6}$/.test(p)) {
      setResult({ tone: "err", msg: lang === "hi" ? "कृपया सही 6-अंकीय पिनकोड डालें।" : "Please enter a valid 6-digit Indian pincode." });
      return;
    }
    if (p === "450001") {
      setResult({
        tone: "fast",
        msg:
          lang === "hi"
            ? "450001 (खंडवा शहर): 2-घंटे एक्सप्रेस डिलीवरी उपलब्ध!"
            : "450001 (Khandwa City): 2-Hour Express Delivery available!",
      });
    } else if (p.startsWith("450")) {
      setResult({
        tone: "dist",
        msg:
          lang === "hi"
            ? `${p} (खंडवा ज़िला): उसी दिन / अगले दिन लोकल डिस्पैच उपलब्ध।`
            : `${p} (Khandwa District): Same-day / Next-day local dispatch available.`,
      });
    } else {
      setResult({
        tone: "india",
        msg:
          lang === "hi"
            ? `${p} (भारत भर में): बल्क व रेलवे ऑर्डर भरोसेमंद ट्रांसपोर्टर से भेजे जाते हैं।`
            : `${p} (Pan-India): Bulk & railway orders dispatched via trusted transporters.`,
      });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#005e90] dark:text-[#22b3e8]">
          <Truck className="h-3.5 w-3.5" /> {lang === "hi" ? "डिलीवरी नेटवर्क" : "Delivery Network"}
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {lang === "hi" ? "पिनकोड जाँच और खंडवा स्टोर लोकेशन" : "Pincode Check & Khandwa Store Location"}
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <form onSubmit={checkPin} className="raja-card rounded-3xl p-6">
            <label className="mb-2 block text-xs font-bold text-[var(--text-secondary)]">
              {lang === "hi" ? "6-अंकीय पिनकोड डालें (जैसे 450001)" : "Enter 6-Digit Pincode (e.g., 450001)"}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                placeholder="450001"
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 font-mono text-sm outline-none focus:border-[#f6911d]"
              />
              <button type="submit" className="btn-orange rounded-xl px-5 py-3 text-xs">
                {lang === "hi" ? "जाँचें" : "Check"}
              </button>
            </div>
            {result && (
              <div
                className={`mt-4 flex items-start gap-2 rounded-xl p-3 text-xs font-semibold ${
                  result.tone === "err"
                    ? "bg-red-500/10 text-red-600 dark:text-red-300"
                    : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                }`}
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                {result.msg}
              </div>
            )}
          </form>

          <div className="raja-card rounded-3xl p-6 text-xs text-[var(--text-secondary)] space-y-3">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f6911d]" />
              <span><strong className="text-[var(--text-primary)]">{COMPANY.brandName}</strong><br />{lang === "hi" ? COMPANY.addressHi : COMPANY.addressEn}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#f6911d]" />
              <span>{lang === "hi" ? COMPANY.hoursHi : COMPANY.hoursEn}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <KhandwaMap />
        </div>
      </div>
    </div>
  );
}
