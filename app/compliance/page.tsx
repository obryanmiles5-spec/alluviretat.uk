import React from 'react';
import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Research Disclaimer & Compliance',
  description: 'Mandatory regulatory notice governing analytical peptide reagents and laboratory stewardship in the UK.',
  alternates: { canonical: '/compliance' },
};

export default function CompliancePage() {
  return <LegalPage page="compliance" />;
}
