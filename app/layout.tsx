import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/components/StoreProvider';
import SiteShell from '@/components/SiteShell';

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.APP_URL ||
  'https://alluviretat.uk'
).trim();
const siteUrl = /^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : `https://${rawSiteUrl}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Alluvi Retatrutide UK | Alluvi Healthcare Research Peptides',
    template: '%s | Alluvi Healthcare UK',
  },
  description:
    'Shop laboratory-verified Alluvi Retatrutide and Alluvi Healthcare research peptides in the UK. 99%+ HPLC purity, batch COAs, and same-day UK dispatch.',
  keywords: [
    'alluvi retatrutide',
    'alluvi healthcare',
    'alluvi retatrutide uk',
    'alluvi healthcare uk',
    'retatrutide 40mg uk',
    'research peptides uk',
    'peptide COA',
  ],
  alternates: {
    canonical: '/',
    languages: {
      'en-GB': '/',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Alluvi Healthcare – Alluvi Retatrutide UK',
    title: 'Alluvi Retatrutide UK | Alluvi Healthcare Research Peptides',
    description:
      'Shop laboratory-verified Alluvi Retatrutide and Alluvi Healthcare research peptides in the UK. 99%+ HPLC purity, batch COAs, and same-day UK dispatch.',
    url: '/',
    images: [
      {
        url: '/hero/slide-1.jpg',
        width: 1200,
        height: 630,
        alt: 'Alluvi Retatrutide 40mg by Alluvi Healthcare UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alluvi Retatrutide UK | Alluvi Healthcare Research Peptides',
    description:
      'Laboratory-verified Alluvi Retatrutide and Alluvi Healthcare research peptides in the UK with batch COAs and same-day cold-chain dispatch.',
    images: ['/hero/slide-1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'GB',
    'geo.placename': 'London, United Kingdom',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Alluvi Healthcare',
      alternateName: ['AlluviRetat', 'Alluvi Retatrutide UK'],
      description:
        'UK supplier of batch-verified Alluvi Retatrutide and high-purity lyophilised research peptides with independent HPLC Certificates of Analysis.',
      email: 'info@alluviretat.uk',
      telephone: '+44 7456 042074',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'London Science Cluster, EC1A',
        addressLocality: 'London',
        postalCode: 'EC1A',
        addressCountry: 'GB',
      },
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
    },
    {
      '@type': 'WebSite',
      name: 'Alluvi Healthcare – Alluvi Retatrutide UK',
      inLanguage: 'en-GB',
      potentialAction: {
        '@type': 'SearchAction',
        target: '/products?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What purity standards do Alluvi Healthcare and Alluvi Retatrutide compounds meet?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every Alluvi Retatrutide and Alluvi Healthcare research peptide lot is independently tested via HPLC and Mass Spectrometry to verify >=99% purity, with batch Certificates of Analysis available prior to UK dispatch.',
          },
        },
        {
          '@type': 'Question',
          name: 'How fast is UK shipping for Alluvi Retatrutide orders?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cleared UK orders placed before 15:00 GMT Monday to Friday are dispatched the same working day via Royal Mail Tracked 24 or DPD cold-chain courier, with free UK delivery on orders over £50.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <StoreProvider>
          <SiteShell>{children}</SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
