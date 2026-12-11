import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import {
  hasValidationErrors,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from '../utils/validation';
import {
  buildContactFormWhatsAppMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const initialFormState: ContactFormData = {
  fullName: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
};

type FormStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'prepared'; payload: ContactFormData }
  | { type: 'delivered'; payload: ContactFormData }
  | { type: 'error'; message: string };

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' });

  const handleFieldChange = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status.type === 'error') {
      setStatus({ type: 'idle' });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting your enquiry.',
      });
      return;
    }

    const endpoint = siteConfig.contactForm.submissionEndpoint.trim();

    // If a backend endpoint or email service has been configured in siteConfig, submit to it.
    if (endpoint) {
      try {
        setStatus({ type: 'submitting' });
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        setStatus({ type: 'delivered', payload: { ...formData } });
        setFormData(initialFormState);
      } catch {
        setStatus({
          type: 'error',
          message:
            'Unable to reach the configured enquiry service right now. Please send your enquiry via WhatsApp or email directly.',
        });
      }
      return;
    }

    // No backend configured yet: transparently inform the user and offer direct WhatsApp / email handoff.
    setStatus({ type: 'prepared', payload: { ...formData } });
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
    setStatus({ type: 'idle' });
  };

  const directWhatsAppUrl = buildWhatsAppUrl();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F7F8FA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-wide text-[#C9A66E]">
            Contact Desk
          </p>
          <h2
            id="contact-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F234A] sm:text-4xl"
          >
            Get in Touch With Us
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#526074] sm:text-lg">
            Reach out to JABU Building Materials Trading for product details, project requirements, or general enquiries across the UAE.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Contact Directory & Google Maps Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="rounded-lg border border-[#202A38]/10 bg-white p-7 sm:p-8">
              <h3 className="text-lg font-bold text-[#0F234A]">
                Direct Contact Details
              </h3>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F7F8FA] text-[#0F234A]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold text-[#526074]">Email</dt>
                    <dd className="mt-0.5 break-all">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-semibold text-[#0F234A] underline decoration-[#E3C598] decoration-2 underline-offset-4 transition-colors hover:text-[#1B3466]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F7F8FA] text-[#0F234A]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#526074]">Phone Number</dt>
                    <dd className="mt-0.5 font-medium text-[#202A38]">
                      {siteConfig.contact.phoneDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F7F8FA] text-[#0F234A]">
                    <WhatsAppIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#526074]">WhatsApp</dt>
                    <dd className="mt-0.5 font-medium text-[#202A38]">
                      {siteConfig.contact.whatsappDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F7F8FA] text-[#0F234A]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#526074]">Business Address</dt>
                    <dd className="mt-0.5 font-medium text-[#202A38]">
                      {siteConfig.contact.addressDisplay}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 border-t border-[#202A38]/10 pt-6">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#0F234A] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1B3466] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#E3C598]" />
                  <span>Chat With Us on WhatsApp</span>
                </a>
                {siteConfig.contact.whatsappIsPlaceholder && (
                  <p className="mt-2.5 text-xs text-[#526074]">
                    WhatsApp number is centrally configured in site settings and ready to be replaced with JABU’s live UAE number.
                  </p>
                )}
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="overflow-hidden rounded-lg border border-[#202A38]/10 bg-white">
              {siteConfig.contact.mapsEmbedUrl ? (
                <iframe
                  title="JABU Building Materials Trading Location Map"
                  src={siteConfig.contact.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-60 w-full border-0"
                />
              ) : (
                <div
                  data-testid="google-maps-placeholder"
                  className="relative flex h-60 flex-col items-center justify-center bg-[#0F234A]/[0.04] p-6 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0F234A]/15 bg-white text-[#0F234A]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#0F234A]">
                    Google Maps Location Placeholder
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#526074]">
                    Interactive UAE office and warehouse map will appear here once the business address is finalized.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Contact Form with Validation & Honest Delivery Feedback */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-lg border border-[#202A38]/10 bg-white p-7 sm:p-10">
              <h3 className="text-xl font-bold text-[#0F234A]">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#526074]">
                Fill in your details below and specify the materials or project requirements you need assistance with.
              </p>

              <AnimatePresence mode="wait">
                {/* Validation Error Summary Banner */}
                {status.type === 'error' && (
                  <motion.div
                    key="form-error"
                    role="alert"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-6 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{status.message}</span>
                  </motion.div>
                )}

                {/* Honest Validated / Prepared State when No Backend Email Service is Configured */}
                {status.type === 'prepared' && (
                  <motion.div
                    key="form-prepared"
                    role="status"
                    data-testid="form-prepared-banner"
                    initial={{ opacity: 0, y: -10, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 rounded-md border border-[#C9A66E]/60 bg-[#E3C598]/15 p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F234A]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-[#0F234A]">
                          Enquiry Validated — Ready to Send
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#202A38]/85">
                          Your enquiry details have been validated. Because no automated email backend is connected yet, this message has <strong>not</strong> been transmitted automatically—choose WhatsApp or your email app below to send it directly to JABU.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={buildWhatsAppUrl(
                              buildContactFormWhatsAppMessage(status.payload),
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0F234A] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1B3466]"
                          >
                            <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#E3C598]" />
                            <span>Send via WhatsApp</span>
                          </a>
                          <a
                            href={buildMailtoUrl(status.payload)}
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#0F234A] bg-white px-4 py-2 text-sm font-semibold text-[#0F234A] whitespace-nowrap transition-colors hover:bg-[#F7F8FA]"
                          >
                            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Open in Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex min-h-[42px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#526074] underline underline-offset-4 hover:text-[#0F234A]"
                          >
                            Clear Form
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Delivered State (Used once siteConfig.contactForm.submissionEndpoint is configured) */}
                {status.type === 'delivered' && (
                  <motion.div
                    key="form-delivered"
                    role="status"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <p className="font-bold">Enquiry Submitted</p>
                      <p className="mt-1">
                        Thank you, {status.payload.fullName}. Your enquiry has been sent to JABU Building Materials Trading.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-semibold text-[#0F234A]"
                    >
                      Full Name <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      placeholder="Enter your full name"
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 text-sm text-[#202A38] placeholder:text-[#526074]/65 transition-colors focus:outline-none ${
                        errors.fullName
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-[#202A38]/18 bg-white focus:border-[#0F234A]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-fullName"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#0F234A]"
                    >
                      Phone Number <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="e.g. +971 50 123 4567"
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 text-sm text-[#202A38] placeholder:text-[#526074]/65 transition-colors focus:outline-none ${
                        errors.phone
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-[#202A38]/18 bg-white focus:border-[#0F234A]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0F234A]"
                    >
                      Email Address <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@company.com"
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 text-sm text-[#202A38] placeholder:text-[#526074]/65 transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-[#202A38]/18 bg-white focus:border-[#0F234A]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#0F234A]"
                    >
                      Subject <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'error-subject' : undefined}
                      placeholder="e.g. Pipes & Fittings / Gypsum Enquiry"
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 text-sm text-[#202A38] placeholder:text-[#526074]/65 transition-colors focus:outline-none ${
                        errors.subject
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-[#202A38]/18 bg-white focus:border-[#0F234A]'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="error-subject"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0F234A]"
                  >
                    Message <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Share the building material categories, quantities, or project specifications you are looking for..."
                    className={`mt-1.5 w-full rounded-md border p-3.5 text-sm text-[#202A38] placeholder:text-[#526074]/65 transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                        : 'border-[#202A38]/18 bg-white focus:border-[#0F234A]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status.type === 'submitting'}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0F234A] px-7 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1B3466] active:scale-[0.98] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4 shrink-0 text-[#E3C598]" aria-hidden="true" />
                    <span>
                      {status.type === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
                    </span>
                  </button>

                  <p className="text-xs text-[#526074]">
                    All fields marked <span className="text-red-700">*</span> are required.
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
