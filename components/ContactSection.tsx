'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import EditableText from './EditableText';
import type { PortfolioContent } from '@/lib/portfolio-types';

interface ContactSectionProps {
  contact: PortfolioContent['contact'];
  serviceTitles: string[];
  selectedService: string;
  onSelectService: (serviceTitle: string) => void;
  isEditing: boolean;
  onUpdateContact: (patch: Partial<PortfolioContent['contact']>) => void;
}

export default function ContactSection({
  contact,
  serviceTitles,
  selectedService,
  onSelectService,
  isEditing,
  onUpdateContact,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    service: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const cleanWhatsappDigits = contact.whatsappDigits.replace(/\D/g, '') || '923074341885';

  const quickMailHref = `mailto:${encodeURIComponent(
    contact.email
  )}?subject=${encodeURIComponent('Digital Marketing Inquiry')}`;

  const quickWhatsappHref = `https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(
    `Hello ${contact.name}, I found your portfolio and would like to discuss digital marketing services.`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setFormError('Please share a brief overview of your project (at least 10 characters).');
      return;
    }

    setSubmittedPayload({
      name: trimmedName,
      email: trimmedEmail,
      service: selectedService,
      message: trimmedMessage,
    });
  };

  const composedMailtoHref = submittedPayload
    ? `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(
        `Project Inquiry: ${submittedPayload.service} (${submittedPayload.name})`
      )}&body=${encodeURIComponent(
        `Name: ${submittedPayload.name}\nEmail: ${submittedPayload.email}\nService: ${submittedPayload.service}\n\nMessage:\n${submittedPayload.message}`
      )}`
    : quickMailHref;

  const composedWhatsappHref = submittedPayload
    ? `https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(
        `Hello ${contact.name}! My name is ${submittedPayload.name} (${submittedPayload.email}). I'm interested in ${submittedPayload.service}.\n\n${submittedPayload.message}`
      )}`
    : quickWhatsappHref;

  return (
    <section
      id="contact"
      className="relative border-t border-blue-500/15 py-20 sm:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-xs font-medium tracking-wider text-blue-400">
            Direct Contact & Inquiry
          </p>
          <EditableText
            as="h2"
            value={contact.heading}
            onChange={(val) => onUpdateContact({ heading: val })}
            isEditing={isEditing}
            ariaLabel="Contact heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-electric-gradient"
          />
          <div className="mt-3">
            <EditableText
              as="p"
              multiline
              value={contact.subheading}
              onChange={(val) => onUpdateContact({ subheading: val })}
              isEditing={isEditing}
              ariaLabel="Contact subheading"
              className="text-[15px] sm:text-base leading-relaxed text-slate-300"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Direct Contact Details & Instant Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-blue-500/20 bg-gradient-to-b from-[#0C1730] to-[#080F20] p-7 sm:p-9"
          >
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-blue-400">Specialist</p>
                <EditableText
                  as="h3"
                  value={contact.name}
                  onChange={(val) => onUpdateContact({ name: val })}
                  isEditing={isEditing}
                  ariaLabel="Contact name"
                  className="mt-1 font-display text-xl font-bold text-white"
                />
              </div>

              <div className="space-y-4 border-t border-white/10 pt-6">
                {/* Email Detail */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-blue-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      {isEditing ? (
                        <EditableText
                          value={contact.email}
                          onChange={(val) => onUpdateContact({ email: val })}
                          isEditing={isEditing}
                          ariaLabel="Contact email"
                          inputClassName="mt-1 text-sm"
                        />
                      ) : (
                        <a
                          href={quickMailHref}
                          className="block truncate text-sm sm:text-base font-medium text-white hover:text-blue-400 transition-colors"
                        >
                          {contact.email}
                        </a>
                      )}
                    </div>
                  </div>
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#070D1B] text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white"
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-sky-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>

                {/* WhatsApp Detail */}
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-blue-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400">WhatsApp / Contact</p>
                    {isEditing ? (
                      <div className="mt-1 space-y-2">
                        <EditableText
                          value={contact.whatsappDisplay}
                          onChange={(val) =>
                            onUpdateContact({
                              whatsappDisplay: val,
                              whatsappDigits: val.replace(/\D/g, ''),
                            })
                          }
                          isEditing={isEditing}
                          ariaLabel="WhatsApp number"
                          inputClassName="text-sm"
                        />
                      </div>
                    ) : (
                      <a
                        href={quickWhatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-sm sm:text-base font-medium text-white tabular-nums hover:text-blue-400 transition-colors"
                      >
                        {contact.whatsappDisplay}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Functional Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
              <a
                href={quickMailHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-[0_0_24px_rgba(37,99,235,0.35)] transition-all hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>

              <a
                href={quickWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-500/40 bg-[#0A1733] px-4 py-2.5 text-sm font-semibold text-sky-100 whitespace-nowrap transition-all hover:border-blue-400 hover:bg-[#102247] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <MessageCircle className="h-4 w-4 text-sky-400" />
                <span>WhatsApp Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-blue-500/15 bg-[#091124]/90 p-7 sm:p-9"
          >
            {submittedPayload ? (
              <div className="flex h-full flex-col justify-between py-4">
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/40 bg-blue-600/20 text-sky-300">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Inquiry Prepared for {contact.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-300">
                    Thank you, {submittedPayload.name}. Your brief for{' '}
                    <span className="font-semibold text-sky-300">
                      {submittedPayload.service}
                    </span>{' '}
                    is ready. Choose your preferred channel below to send it
                    directly now:
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={composedWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-[0_0_24px_rgba(37,99,235,0.4)] transition-colors hover:bg-blue-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={composedMailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-blue-500/35 bg-[#0C1732] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-blue-400"
                    >
                      <Mail className="h-4 w-4 text-blue-400" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedPayload(null);
                      setSenderName('');
                      setSenderEmail('');
                      setMessage('');
                    }}
                    className="text-xs font-semibold text-blue-400 hover:text-sky-300"
                  >
                    Write another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-sender-name"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-sender-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-white/15 bg-[#050A16] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-sender-email"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-sender-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/15 bg-[#050A16] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service-select"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Service Needed
                  </label>
                  <select
                    id="contact-service-select"
                    value={selectedService}
                    onChange={(e) => onSelectService(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#050A16] px-4 py-3 text-sm text-white transition-colors focus:border-blue-400 focus:outline-none"
                  >
                    {serviceTitles.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                    <option value="Full Digital Marketing Package">
                      Full Digital Marketing Package
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your brand, goals, and timeline..."
                    className="w-full rounded-xl border border-white/15 bg-[#050A16] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-400">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shadow-[0_0_24px_rgba(37,99,235,0.4)] transition-all hover:from-blue-500 hover:to-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Send className="h-4 w-4" />
                    <span>Contact Me</span>
                  </button>

                  <span className="text-xs text-slate-400">
                    Direct reply to {contact.email}
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
