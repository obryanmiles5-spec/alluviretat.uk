import React from 'react';
import type { Metadata } from 'next';
import CoaPage from '@/components/CoaPage';

export const metadata: Metadata = {
  title: 'Alluvi Retatrutide Certificates of Analysis (COA)',
  description:
    'Verify independent third-party HPLC and Mass Spectrometry batch Certificates of Analysis for Alluvi Retatrutide and Alluvi Healthcare compounds.',
  alternates: { canonical: '/coa' },
};

export default function CoaRoutePage() {
  return <CoaPage />;
}
