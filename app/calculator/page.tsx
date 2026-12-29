import React from 'react';
import type { Metadata } from 'next';
import PeptideCalculator from '@/components/PeptideCalculator';

export const metadata: Metadata = {
  title: 'Peptide Reconstitution Calculator',
  description:
    'Calculate exact U-100 syringe pulls and vial concentrations for Alluvi Retatrutide and laboratory peptide reconstitution.',
  alternates: { canonical: '/calculator' },
};

export default function CalculatorPage() {
  return <PeptideCalculator />;
}
