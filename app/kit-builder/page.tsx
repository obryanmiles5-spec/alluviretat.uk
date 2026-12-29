import React from 'react';
import type { Metadata } from 'next';
import KitBuilder from '@/components/KitBuilder';

export const metadata: Metadata = {
  title: 'Custom Assay Kit Builder',
  description:
    'Mix any 5 or 10 lyophilised research peptides from Alluvi Healthcare UK and save up to 20% automatically.',
  alternates: { canonical: '/kit-builder' },
};

export default function KitBuilderPage() {
  return <KitBuilder />;
}
