import React from 'react';
import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Commercial supply terms, institutional purchasing, and laboratory compliance for Alluvi Healthcare UK.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return <LegalPage page="terms" />;
}
