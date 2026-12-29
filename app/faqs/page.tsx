import React from 'react';
import type { Metadata } from 'next';
import FaqsView from '@/components/FaqsView';

export const metadata: Metadata = {
  title: 'Alluvi Retatrutide & Alluvi Healthcare FAQs',
  description:
    'Answers to common questions about Alluvi Retatrutide purity, UK same-day cold-chain shipping, Net-30 academic accounts, and batch COAs.',
  alternates: { canonical: '/faqs' },
};

export default function FaqsPage() {
  return <FaqsView />;
}
