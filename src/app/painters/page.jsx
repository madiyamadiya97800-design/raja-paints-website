"use client";

import React, { useState } from "react";
import { Users, CheckCircle2, Award, Truck, CreditCard, BadgePercent } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { COMPANY } from "@/lib/businessData";

export default function PaintersPage() {
  const { lang } = useApp();
  const [form, setForm] = useState({ name: "", phone: "", area: "", work: "House Painting" });
  const [done, setDone] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/rfq", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, type: "painter" }),
    });
    const data = await res.json();
    if (res.ok) {
      setDone(data.ref);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#e07d00] dark:text-[#f6911d]">
          <Users className="h-3.5 w-3.5" /> {lang === "hi" ? "पेंटर और ठेकेदार ज़ोन" : "Painter & Contractor Zone"}
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {lang === "hi" ? "ट्रेड कार्ड रजिस्ट्रेशन" : "Trade Card Registration"}
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {[
            { icon: BadgePercent, en: "Trade Benefits", hi: "विशेष ट्रेड छूट", dEn: "Contractor support on regular & bulk orders.", dHi: "रेगुलर और बल्क ऑर्डर पर पेंटर व ठेकेदार लाभ।" },
            { icon: Award, en: "Reward Points", hi: "लॉयल्टी पॉइंट्स", dEn: "Earn points on purchases, redeemable on rewards.", dHi: "खरीद पर पॉइंट्स और त्योहारी इनाम।" },
            { icon: Truck, en: "Priority Dispatch", hi: "प्राथमिकता डिलीवरी", dEn: "Fast Khandwa city site drops so work never stops.", dHi: "खंडवा शहर में साइट पर तेज़ डिलीवरी।" },
            { icon: CreditCard, en: "Easy Trade Card", hi: "ट्रेड कार्ड बिलिंग", dEn: "Register once for smooth repeat ordering.", dHi: "एक बार रजिस्टर करें और आसान बिलिंग पाएँ।" },
          ].map(({ icon: Icon, en, hi, dEn, dHi }) => (
            <div key={en} className="raja-card rounded-2xl p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#173460] text-[#f6911d]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{lang === "hi" ? hi : en}</h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{lang === "hi" ? dHi : dEn}</p>
            </div>
          ))}
        </div>

        <div className="raja-card rounded-3xl p-6 sm:p-8 lg:col-span-6">
          {done ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-500" />
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                {lang === "hi" ? "रजिस्ट्रेशन मिल गया!" : "Registration Received!"}
              </h2>
              <p className="mt-1 font-mono text-sm font-bold text-[#f6911d]">Ref: {done}</p>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Trade Card Registration (${done}) - ${form.name}, ${form.phone}, ${form.area}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-orange mt-5 inline-block rounded-xl px-6 py-3 text-xs"
              >
                Confirm on WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                {lang === "hi" ? "अभी जुड़ें" : "Register Now"}
              </h2>
              <input
                required
                type="text"
                placeholder={lang === "hi" ? "पूरा नाम" : "Full Name"}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
              />
              <input
                required
                type="tel"
                maxLength={10}
                placeholder={lang === "hi" ? "मोबाइल नंबर (10 अंक)" : "Mobile Number (10 digits)"}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
              />
              <input
                required
                type="text"
                placeholder={lang === "hi" ? "शहर / एरिया" : "City / Area"}
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
              />
              <select
                value={form.work}
                onChange={(e) => setForm({ ...form, work: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
              >
                <option>House Painting</option>
                <option>Industrial / Steel Fabrication</option>
                <option>Railway Contractor</option>
                <option>Waterproofing Specialist</option>
              </select>
              <button type="submit" className="btn-orange w-full rounded-xl py-3.5 text-sm">
                {lang === "hi" ? "रजिस्टर करें" : "Submit Registration"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
