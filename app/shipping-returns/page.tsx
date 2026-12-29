import React from 'react';
import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Shipping & Returns Policy',
  description: 'UK same-day dispatch cutoffs, cold-chain packaging standards, and damaged-transit replacement procedures.',
  alternates: { canonical: '/shipping-returns' },
};

export default function ShippingReturnsPage() {
  return <LegalPage page="shipping" />;
}
