import React from "react";
import { notFound } from "next/navigation";
import { RAILWAY_PRODUCTS } from "@/lib/businessData";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return RAILWAY_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = RAILWAY_PRODUCTS.find((x) => x.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — H A RAJA (Raja Paints)`,
    description: product.summaryEn,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = RAILWAY_PRODUCTS.find((x) => x.slug === slug);
  if (!product) notFound();

  const others = RAILWAY_PRODUCTS.filter((x) => x.slug !== slug).slice(0, 3);
  return <ProductDetailClient product={product} others={others} />;
}
