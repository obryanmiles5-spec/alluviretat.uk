import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/lib/data';
import ProductDetailView from '@/components/ProductDetailView';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return { title: 'Compound Not Found' };
  }
  return {
    title: `${product.code} UK`,
    description: `${product.name} supplied by Alluvi Healthcare UK. Independently HPLC-tested (${product.purity} purity) research compound with same-day UK cold-chain dispatch.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.code} UK | Alluvi Healthcare`,
      description: `${product.name} — ${product.purity} HPLC-verified research compound in the UK.`,
      images: [{ url: product.img, alt: product.code }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const sameCategory = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category !== product.category
  );
  const relatedProducts = [...sameCategory, ...others].slice(0, 4);

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />;
}
