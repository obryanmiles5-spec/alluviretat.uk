'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';

export default function ContactView() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingContact(true);
    setContactError('');
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', data: contactForm }),
      });
      if (response.ok) {
        setContactSuccess(true);
      } else {
        setContactError('Failed to transmit inquiry automatically. Please email info@alluviretat.uk or message us on WhatsApp.');
      }
    } catch {
      setContactError('Failed to transmit inquiry automatically. Please email info@alluviretat.uk or message us on WhatsApp.');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-[600px] border-b border-slate-200">
      <div className="container-edge max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full font-bold border border-teal-100">
            Secure Customer Desk
          </span>
          <h1 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight mt-5">
            Contact Alluvi Healthcare
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl mx-auto font-medium leading-relaxed">
            Reach our billing, lab dispatch, or general academic support. We aim to respond to all institutional queries within 1 business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="text-base font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3">
              Send Inquiry Ticket
            </h2>

            {contactSuccess ? (
              <div className="bg-teal-50 border border-teal-100 text-slate-800 rounded-2xl p-6 text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-teal-100/50 flex items-center justify-center mx-auto text-teal-700">
                  <Check className="h-6 w-6" />
                </div>
                <p className="font-extrabold text-slate-900">Inquiry Transmitted Successfully</p>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Thank you. Your inquiry has been routed to our UK support desk. A representative will respond to{' '}
                  <span className="text-slate-900 font-bold">{contactForm.email}</span> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactSuccess(false);
                    setContactForm({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="mt-3 text-xs text-teal-700 hover:underline font-bold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Researcher Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Dr. Alexander Fleming"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="alexander@oxford.ac.uk"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Subject *
                  </label>
                  <input
                    required
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="Alluvi Retatrutide HPLC Batch Inquiry"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Your Message / Inquiry Details *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => setContactForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Please supply information on sequence fidelity testing..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium resize-none"
                  />
                </div>

                {contactError && (
                  <p className="text-xs text-red-600 font-semibold">{contactError}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmittingContact}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isSubmittingContact ? 'Transmitting Inquiry...' : 'Transmit Security Inquiry Ticket'}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-slate-800 uppercase tracking-wider text-xs">Direct Support</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                For registered universities, clinics, and CRO contract research platforms seeking Net-30 invoice facilities:
              </p>
              <div className="font-mono text-xs text-slate-800 space-y-1.5">
                <div className="text-teal-600 font-bold">Email: info@alluviretat.uk</div>
                <div className="font-bold">
                  WhatsApp / Phone Support:{' '}
                  <a
                    href="https://wa.me/447456042074"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline"
                  >
                    +44 7456 042074
                  </a>
                </div>
                <div className="text-slate-400 font-medium">
                  Registered Dispatch Office: London Science Cluster, EC1A
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-slate-800 uppercase tracking-wider text-xs">Academic Quotes</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Certified institutions can upload formal Purchase Orders (POs) directly via email for rapid batch allocations and prioritised courier dispatch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
