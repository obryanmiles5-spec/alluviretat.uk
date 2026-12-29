import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ProductsCatalogView from '@/components/ProductsCatalogView';

export const metadata: Metadata = {
  title: 'Alluvi Retatrutide & Research Peptide Catalog',
  description:
    'Browse UK research peptides from Alluvi Healthcare including Alluvi Retatrutide 40mg, 20mg pens, and multi-vial bundles with independent HPLC COAs.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-slate-500">Loading compound catalog...</div>
      }
    >
      <ProductsCatalogView />
    </Suspense>
  );
}
