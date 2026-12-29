import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, Truck, Cookie, Scale, ArrowLeft } from 'lucide-react';

export type LegalPageKey = 'terms' | 'privacy' | 'shipping' | 'compliance' | 'cookies';

interface LegalSection {
  heading: string;
  body: string;
}

interface LegalDoc {
  title: string;
  subtitle: string;
  updated: string;
  icon: React.ReactNode;
  sections: LegalSection[];
}

const LEGAL_DOCS: Record<LegalPageKey, LegalDoc> = {
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Governing commercial supply, institutional purchasing, and laboratory compliance for all AlluviRetat orders.',
    updated: 'January 2026',
    icon: <Scale className="h-5 w-5 text-teal-600" />,
    sections: [
      {
        heading: '1. Scope & Research-Only Qualification',
        body: 'All compounds, lyophilised peptides, and analytical reagents supplied by AlluviRetat are strictly intended for in-vitro laboratory research, biochemical assay calibration, and qualified institutional use. By placing an order, you confirm that you are at least 18 years of age and affiliated with a qualified research, academic, or analytical setting.',
      },
      {
        heading: '2. Orders, Pricing & Payment',
        body: 'All prices are displayed in GBP (£). Orders placed via our direct checkout or WhatsApp order desk are confirmed upon receipt of cleared BACS/Faster Payments settlement or approved institutional Net-30 purchase order. AlluviRetat reserves the right to decline or cancel orders that fail compliance screening.',
      },
      {
        heading: '3. Analytical Purity & Batch Documentation',
        body: 'Every dispatched batch is supported by third-party HPLC and Mass Spectrometry verification targeting ≥99% purity. Batch Certificates of Analysis (COAs) are available through our COA library and upon request.',
      },
      {
        heading: '4. Liability & Handling Responsibility',
        body: 'The purchaser assumes full responsibility for safe storage, handling, reconstitution, and regulatory compliance upon delivery. Under no circumstances may products be used for human or veterinary therapeutic, diagnostic, cosmetic, or consumer administration.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How AlluviRetat collects, protects, and processes customer and institutional data in accordance with UK GDPR.',
    updated: 'January 2026',
    icon: <ShieldCheck className="h-5 w-5 text-teal-600" />,
    sections: [
      {
        heading: '1. Data We Collect',
        body: 'We collect only the information required to process and dispatch your laboratory order: full name, institution or billing details, delivery address, email address, and telephone/WhatsApp contact number.',
      },
      {
        heading: '2. How Your Data Is Used',
        body: 'Your information is used solely for order fulfilment, cold-chain courier tracking notifications, batch COA correspondence, and statutory UK accounting obligations. We never sell, rent, or trade customer records to third-party marketers.',
      },
      {
        heading: '3. Security & Encryption',
        body: 'All web traffic is protected with 256-bit TLS/SSL encryption. Order communications and records are restricted to authorised fulfilment personnel and retained only as long as legally required.',
      },
      {
        heading: '4. Your UK GDPR Rights',
        body: 'You may request access to, correction of, or deletion of your personal data at any time by contacting info@alluviretat.uk or messaging our support desk on +44 7456 042074.',
      },
    ],
  },
  shipping: {
    title: 'Shipping & Returns Policy',
    subtitle: 'UK same-day dispatch cutoffs, cold-chain packaging standards, and damaged-transit replacement procedures.',
    updated: 'January 2026',
    icon: <Truck className="h-5 w-5 text-teal-600" />,
    sections: [
      {
        heading: '1. Same-Day UK Dispatch',
        body: 'Orders cleared before 15:00 GMT (Monday to Friday) are dispatched the same working day from our London Science Cluster facility via Royal Mail Tracked 24 or DPD Next-Day Cold-Chain Courier. Free UK shipping applies automatically on orders over £50.',
      },
      {
        heading: '2. Discreet & Temperature-Controlled Packaging',
        body: 'Lyophilised vials are vacuum-sealed and shipped in plain, unmarked protective packaging with insulated cold-chain liners where required to preserve structural stability during transit.',
      },
      {
        heading: '3. Returns & Refunds',
        body: 'Due to strict laboratory integrity and cold-chain custody controls, we cannot accept returns of opened or temperature-sensitive reagents once dispatched. Unopened items returned within 14 days in original sealed condition require prior written authorisation.',
      },
      {
        heading: '4. Transit Damage or Discrepancies',
        body: 'If a vial arrives damaged or an order discrepancy occurs, please notify us within 48 hours of delivery with photographic evidence via info@alluviretat.uk or WhatsApp (+44 7456 042074) for an immediate priority replacement or full refund.',
      },
    ],
  },
  compliance: {
    title: 'Research Disclaimer & Compliance',
    subtitle: 'Mandatory regulatory notice governing analytical peptide reagents and laboratory stewardship.',
    updated: 'January 2026',
    icon: <FileText className="h-5 w-5 text-teal-600" />,
    sections: [
      {
        heading: '1. Not for Human or Veterinary Consumption',
        body: 'All products listed on AlluviRetat are sold exclusively as research chemicals and analytical reference materials for in-vitro laboratory experimentation. They are not medicines, supplements, food additives, or cosmetic ingredients.',
      },
      {
        heading: '2. No Medical or Dosing Advice',
        body: 'Information published on our website, blog, or reconstitution calculator is provided strictly for educational and analytical reference purposes. Nothing on this site constitutes medical advice or therapeutic guidance.',
      },
      {
        heading: '3. Independent Analytical Verification',
        body: 'Batches undergo third-party HPLC purity screening and Mass Spectrometry identity confirmation. Researchers should independently verify storage temperatures (-20°C lyophilised; 2–8°C reconstituted) in accordance with institutional SOPs.',
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    subtitle: 'Essential browser storage used to maintain cart state, catalog filters, and fast page navigation.',
    updated: 'January 2026',
    icon: <Cookie className="h-5 w-5 text-teal-600" />,
    sections: [
      {
        heading: '1. Strictly Necessary Cookies & Local Storage',
        body: 'AlluviRetat uses essential browser storage to preserve your shopping cart, custom kit selections, and reconstitution calculator inputs while you browse the catalog.',
      },
      {
        heading: '2. No Intrusive Ad Tracking',
        body: 'We do not deploy third-party cross-site advertising pixels or sell browsing telemetry. Essential session preferences remain local to your browser.',
      },
      {
        heading: '3. Managing Preferences',
        body: 'You can clear or block cookies at any time in your browser settings. Note that disabling local storage may reset your shopping cart between visits.',
      },
    ],
  },
};

const LEGAL_NAV: { key: LegalPageKey; label: string; to: string }[] = [
  { key: 'terms', label: 'Terms & Conditions', to: '/terms' },
  { key: 'privacy', label: 'Privacy Policy', to: '/privacy' },
  { key: 'shipping', label: 'Shipping & Returns', to: '/shipping-returns' },
  { key: 'compliance', label: 'Research Disclaimer', to: '/compliance' },
  { key: 'cookies', label: 'Cookie Policy', to: '/cookies' },
];

export default function LegalPage({ page }: { page: LegalPageKey }) {
  const doc = LEGAL_DOCS[page];

  return (
    <div className="py-12 sm:py-16 bg-slate-50 min-h-[65vh] border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
          <Link to="/" className="hover:text-teal-700 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-slate-400">Legal</span>
          <span>/</span>
          <span className="text-slate-900">{doc.title}</span>
        </nav>

        {/* Quick Legal Switcher */}
        <div className="flex flex-wrap gap-2 mb-8">
          {LEGAL_NAV.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                item.key === page
                  ? 'bg-[#0B2538] text-white border-[#0B2538]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-teal-500 hover:text-teal-700'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Document Card */}
        <article className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-10">
          <div className="flex items-start gap-3.5 pb-6 border-b border-slate-100">
            <div className="h-10 w-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0">
              {doc.icon}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {doc.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                {doc.subtitle}
              </p>
              <p className="text-[11px] font-mono text-slate-400 mt-2 uppercase tracking-wider">
                Last Updated: {doc.updated} · AlluviRetat UK
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 mt-2">
            {doc.sections.map((section) => (
              <section key={section.heading} className="py-5">
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900 mb-2">
                  {section.heading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <p className="text-slate-500 font-medium">
              Questions? Contact{' '}
              <a href="mailto:info@alluviretat.uk" className="text-teal-700 font-bold hover:underline">
                info@alluviretat.uk
              </a>{' '}
              or WhatsApp{' '}
              <a
                href="https://wa.me/447456042074"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 font-bold hover:underline"
              >
                +44 7456 042074
              </a>
              .
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 font-bold text-teal-700 hover:text-teal-800 hover:underline shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Catalog
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
