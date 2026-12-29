import React from 'react';
import type { Metadata } from 'next';
import ContactView from '@/components/ContactView';

export const metadata: Metadata = {
  title: 'Contact Alluvi Healthcare UK (+44 7456 042074)',
  description:
    'Contact Alluvi Healthcare UK via email or WhatsApp (+44 7456 042074) for Alluvi Retatrutide orders, batch COAs, and Net-30 laboratory quotes.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <ContactView />;
}
