"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2, FileText } from "lucide-react";
import { useApp } from "./AppProviders";
import { COMPANY } from "@/lib/businessData";

export default function ContactClient() {
  const searchParams = useSearchParams();
  const { t, lang } = useApp();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    company: "",
    pincode: "",
    product: "",
    qty: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const prod = searchParams.get("product");
    if (prod) setForm((f) => ({ ...f, product: prod }));
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading" });
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: "quotation" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", msg: data.error || "Please check your details." });
        return;
      }
      setStatus({ type: "success", ref: data.ref });
    } catch {
      setStatus({ type: "error", msg: "Network error. Please try again." });
    }
  };

  const waUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    `Hello H A RAJA (Raja Paints), Quotation Request:\nProduct: ${form.product || "General / Bulk BOQ"}\nQty: ${form.qty || "-"}\nName: ${form.name}\nPhone: ${form.phone}\nPincode: ${form.pincode}`
  )}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#e07d00] dark:text-[#f6911d]">
          <FileText className="h-3.5 w-3.5" /> RFQ / Bulk BOQ
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {lang === "hi" ? "कोटेशन माँगें (रिटेल, बल्क या रेलवे)" : "Request a Quotation (Retail, Bulk & Railway)"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">{t.noPricePolicy}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Info */}
        <div className="navy-grid-bg space-y-5 rounded-3xl p-7 text-white lg:col-span-5">
          <div>
            <div className="text-lg font-extrabold">{COMPANY.brandName}</div>
            <div className="text-xs text-[#f6911d]">{COMPANY.legalName} • Est. {COMPANY.established}</div>
          </div>
          <div className="space-y-3 text-sm text-slate-200">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#f6911d]" />
              <a href={`tel:${COMPANY.phone}`} className="font-bold hover:text-[#f6911d]">{COMPANY.phoneDisplay}</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#f6911d]" />
              <span>{COMPANY.email}</span>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#f6911d]" />
              <span className="text-xs leading-relaxed">
                {lang === "hi" ? COMPANY.addressHi : COMPANY.addressEn}
                <br />
                {lang === "hi" ? COMPANY.hoursHi : COMPANY.hoursEn}
              </span>
            </div>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" /> Send Enquiry on WhatsApp
          </a>
        </div>

        {/* RFQ Form */}
        <div className="raja-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
          {status?.type === "success" ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-14 w-14 text-emerald-500" />
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                {lang === "hi" ? "कोटेशन रिक्वेस्ट मिल गई!" : "Quotation Request Received!"}
              </h2>
              <p className="mt-2 font-mono text-base font-bold text-[#f6911d]">Ref ID: {status.ref}</p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" /> Also Share on WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder={lang === "hi" ? "आपका नाम *" : "Full Name *"}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
                />
                <input
                  required
                  type="tel"
                  maxLength={10}
                  placeholder={lang === "hi" ? "मोबाइल (10 अंक) *" : "Mobile (10 digits) *"}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
                />
                <input
                  type="text"
                  placeholder={lang === "hi" ? "कंपनी / ठेकेदार (वैकल्पिक)" : "Company / Contractor (Optional)"}
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
                />
                <input
                  type="text"
                  maxLength={6}
                  placeholder={lang === "hi" ? "पिनकोड (6 अंक)" : "Pincode (6 digits)"}
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "") })}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
                />
              </div>

              <input
                type="text"
                placeholder={lang === "hi" ? "प्रोडक्ट / ब्रांड / शेड कोड" : "Product / Brand / Shade Code"}
                value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
              />
              <input
                type="text"
                placeholder={lang === "hi" ? "अनुमानित मात्रा (जैसे 200 L / 40 kg)" : "Approx. Quantity (e.g. 200 L / 40 kg)"}
                value={form.qty}
                onChange={(e) => setForm({ ...form, qty: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
              />
              <textarea
                rows={3}
                placeholder={lang === "hi" ? "प्रोजेक्ट विवरण / TDS की ज़रूरत..." : "Project details / TDS / MSDS requirement..."}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm outline-none focus:border-[#f6911d]"
              />
              {status?.type === "error" && (
                <p className="text-xs font-semibold text-red-500">{status.msg}</p>
              )}
              <button type="submit" disabled={status?.type === "loading"} className="btn-orange w-full rounded-xl py-3.5 text-sm">
                {status?.type === "loading" ? "..." : t.actions.getQuote}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
