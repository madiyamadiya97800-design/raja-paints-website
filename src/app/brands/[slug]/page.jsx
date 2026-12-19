import React from "react";
import { notFound } from "next/navigation";
import { RETAIL_BRANDS } from "@/lib/businessData";
import BrandDetailClient from "@/components/BrandDetailClient";

export function generateStaticParams() {
  return RETAIL_BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const brand = RETAIL_BRANDS.find((b) => b.slug === slug);
  if (!brand) return { title: "Brand Not Found" };
  return {
    title: `${brand.name} — H A RAJA (Raja Paints, Khandwa)`,
    description: brand.introEn,
  };
}

export default async function BrandPage({ params }) {
  const { slug } = await params;
  const brand = RETAIL_BRANDS.find((b) => b.slug === slug);
  if (!brand) notFound();
  return <BrandDetailClient brand={brand} />;
}
