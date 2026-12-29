import React from 'react';
import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Essential browser storage used by Alluvi Healthcare UK to preserve shopping cart state and calculator preferences.',
  alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
  return <LegalPage page="cookies" />;
}
