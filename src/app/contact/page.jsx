import React, { Suspense } from "react";
import ContactClient from "@/components/ContactClient";

export const metadata = {
  title: "Get Quotation (RFQ) — H A RAJA (Raja Paints)",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-6 py-20 text-sm">Loading form...</div>}>
      <ContactClient />
    </Suspense>
  );
}
