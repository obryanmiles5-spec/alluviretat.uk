import React from 'react';
import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy (UK GDPR)',
  description: 'How Alluvi Healthcare UK collects, protects, and processes customer and institutional data under UK GDPR.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return <LegalPage page="privacy" />;
}
