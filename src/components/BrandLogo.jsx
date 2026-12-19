"use client";

import React from "react";
import { COMPANY } from "@/lib/businessData";

/**
 * LOCKED BRAND LOGO COMPONENT (Permanent Owner Rule — BRAND_LOCK_RULES.md)
 * - Always displayed on a pure crisp WHITE (#FFFFFF) background.
 * - "H A RAJA" in Dark Navy Blue (#0E1B33)
 * - "RAJA PAINTS" / "राजा पेंट्स" in Dark Navy Blue (#173460)
 */
export default function BrandLogo({ lang = "en", size = "md", subtitleSuffix = "" }) {
  const isLg = size === "lg";
  return (
    <div className="inline-flex shrink-0 items-center gap-2.5 bg-white">
      <div
        className={`flex shrink-0 items-center justify-center bg-white ${
          isLg ? "h-14 w-14" : "h-12 w-12"
        }`}
      >
        <img
          src={COMPANY.logoMark}
          alt="H A RAJA Raja Paints logo"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="leading-tight">
        <div
          className={`font-extrabold tracking-wide text-[#0e1b33] ${
            isLg ? "text-lg sm:text-xl" : "text-base sm:text-lg"
          }`}
        >
          {COMPANY.brandShort}
        </div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#173460]">
          {lang === "hi" ? "राजा पेंट्स" : "RAJA PAINTS"}
          {subtitleSuffix ? ` ${subtitleSuffix}` : ""}
        </div>
      </div>
    </div>
  );
}
