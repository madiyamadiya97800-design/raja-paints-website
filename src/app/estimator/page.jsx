"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, MessageCircle, FileText, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { COMPANY } from "@/lib/businessData";

/**
 * STRICT QUANTITY-ONLY ESTIMATOR (LOCKED DECISION #2 = A)
 * ZERO ₹ rates or MRP shown anywhere — outputs kg / litres with 10% wastage.
 */
export default function EstimatorPage() {
  const { t, lang } = useApp();
  const [carpetArea, setCarpetArea] = useState(1000);
  const [space, setSpace] = useState("interior");
  const [need, setNeed] = useState("fresh");
  const [coats, setCoats] = useState(2);

  const qty = useMemo(() => {
    const area = Math.max(100, Number(carpetArea) || 100);
    const paintableArea = Math.round(space === "interior" ? area * 3.5 : area * 1.8);
    const wastageFactor = 1.1; // +10% wastage

    // Typical standard coverages (no rates!)
    const puttyKg = need === "fresh" ? Math.ceil((paintableArea / 15) * wastageFactor) : 0;
    const primerL = Math.ceil((paintableArea / 130) * (need === "fresh" ? 1 : 0.6) * wastageFactor);
    const topcoatL = Math.ceil(((paintableArea * coats) / 135) * wastageFactor);

    return { paintableArea, puttyKg, primerL, topcoatL };
  }, [carpetArea, space, need, coats]);

  const summaryMsg = `Hello H A RAJA (Raja Paints), please quote for:\n• Space: ${space} (${need})\n• Carpet Area: ${carpetArea} sq.ft. (~${qty.paintableArea} sq.ft. surface)\n• Putty: ${qty.puttyKg} kg\n• Primer: ${qty.primerL} L\n• Topcoat (${coats} coats): ${qty.topcoatL} L`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#e07d00] dark:text-[#f6911d]">
          <Calculator className="h-3.5 w-3.5" /> {t.nav.estimator}
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {lang === "hi" ? "पेंट मात्रा कैलकुलेटर (सिर्फ़ किलो / लीटर)" : "Paint Quantity Estimator (kg / Litres Only)"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          {t.noPricePolicy}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="raja-card space-y-6 rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="mb-2 flex justify-between text-xs font-bold text-[var(--text-secondary)]">
              <span>{lang === "hi" ? "कार्पेट एरिया (वर्ग फुट)" : "Carpet Area (sq.ft.)"}</span>
              <span className="font-mono text-base text-[#173460] dark:text-[#f6911d]">{carpetArea} sq.ft.</span>
            </div>
            <input
              type="range"
              min={200}
              max={6000}
              step={50}
              value={carpetArea}
              onChange={(e) => setCarpetArea(Number(e.target.value))}
              className="w-full accent-[#f6911d]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-xs font-bold text-[var(--text-secondary)]">
                {lang === "hi" ? "जगह" : "Surface"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {["interior", "exterior"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpace(s)}
                    className={`rounded-xl border py-2.5 text-xs font-bold capitalize ${
                      space === s
                        ? "border-[#f6911d] bg-[#f6911d]/15 text-[#0e1b33] dark:text-[#f6911d]"
                        : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-[var(--text-secondary)]">
                {lang === "hi" ? "पेंटिंग प्रकार" : "Work Type"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "fresh", l: "Fresh" },
                  { id: "repaint", l: "Repaint" },
                ].map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setNeed(n.id)}
                    className={`rounded-xl border py-2.5 text-xs font-bold ${
                      need === n.id
                        ? "border-[#f6911d] bg-[#f6911d]/15 text-[#0e1b33] dark:text-[#f6911d]"
                        : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {n.l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-[var(--text-secondary)]">
              {lang === "hi" ? "टॉपकोट की संख्या" : "Topcoat Layers"}
            </label>
            <div className="flex gap-2">
              {[2, 3].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCoats(c)}
                  className={`flex-1 rounded-xl border py-2.5 text-xs font-bold ${
                    coats === c
                      ? "border-[#f6911d] bg-[#f6911d]/15 text-[#0e1b33] dark:text-[#f6911d]"
                      : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  {c} Coats
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#22b3e8]/35 bg-[#22b3e8]/10 px-4 py-3 text-xs text-[var(--text-primary)]">
            <ShieldCheck className="mr-1.5 inline h-4 w-4 text-[#005e90] dark:text-[#22b3e8]" />
            {lang === "hi"
              ? "अनुमान में 10% वेस्टेज शामिल है। कोई अनुमानित ₹ कीमत नहीं दिखाई गई है।"
              : "Includes 10% wastage allowance. No ₹ price estimates are shown online."}
          </div>
        </div>

        {/* Output Card (Quantities ONLY!) */}
        <div className="navy-grid-bg flex flex-col justify-between rounded-3xl p-6 text-white sm:p-8 lg:col-span-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#f6911d]">
              {lang === "hi" ? "अनुमानित सामग्री मात्रा" : "Estimated Material Required"}
            </div>
            <div className="mt-1 text-xs text-slate-300">
              {lang === "hi" ? "पेंट योग्य सतह ≈" : "Approx. Surface Area:"} <strong>{qty.paintableArea} sq.ft.</strong>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5">
                <span className="text-sm text-slate-200">{lang === "hi" ? "वॉल पुट्टी (2 कोट)" : "Wall Putty (2 Coats)"}</span>
                <span className="text-xl font-extrabold text-[#f6911d]">{qty.puttyKg} kg</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5">
                <span className="text-sm text-slate-200">{lang === "hi" ? "प्राइमर" : "Primer"}</span>
                <span className="text-xl font-extrabold text-[#22b3e8]">{qty.primerL} L</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5">
                <span className="text-sm text-slate-200">{lang === "hi" ? `टॉपकोट पेंट (${coats} कोट)` : `Topcoat Paint (${coats} Coats)`}</span>
                <span className="text-xl font-extrabold text-white">{qty.topcoatL} L</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <Link
              href={`/contact?product=${encodeURIComponent(`Quantity Quote: Putty ${qty.puttyKg}kg, Primer ${qty.primerL}L, Paint ${qty.topcoatL}L`)}`}
              className="btn-orange flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm"
            >
              <FileText className="h-4 w-4" /> {t.actions.getQuote}
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(summaryMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" /> {t.actions.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
