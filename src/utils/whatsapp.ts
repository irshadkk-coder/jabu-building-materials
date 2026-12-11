import { siteConfig } from '../config/siteConfig';
import type { ContactFormData } from './validation';

/**
 * Strips non-numeric characters so WhatsApp click-to-chat URLs always receive digits only.
 */
export function sanitizeWhatsAppNumber(rawNumber: string): string {
  return rawNumber.replace(/\D/g, '');
}

/**
 * Builds the exact category-specific WhatsApp enquiry message.
 */
export function buildProductEnquiryMessage(categoryTitle: string): string {
  const cleanTitle = categoryTitle.trim();
  return `Hello JABU, I am interested in your ${cleanTitle} products. Please share more details.`;
}

/**
 * Builds a URL-encoded WhatsApp click-to-chat URL using the centralized config number.
 */
export function buildWhatsAppUrl(
  message: string = siteConfig.contact.defaultWhatsAppMessage,
  numberOverride?: string,
): string {
  const digits = sanitizeWhatsAppNumber(
    numberOverride ?? siteConfig.contact.whatsappNumber,
  );
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encodedMessage}`;
}

/**
 * Formats a validated contact form submission into a clean WhatsApp message.
 */
export function buildContactFormWhatsAppMessage(data: ContactFormData): string {
  return [
    'Hello JABU Building Materials Trading,',
    '',
    `Subject: ${data.subject.trim()}`,
    `Name: ${data.fullName.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Email: ${data.email.trim()}`,
    '',
    'Enquiry Details:',
    data.message.trim(),
  ].join('\n');
}

/**
 * Builds a mailto: URL addressed to the official JABU email with subject and body prefilled.
 */
export function buildMailtoUrl(data: ContactFormData): string {
  const subject = encodeURIComponent(`[Website Enquiry] ${data.subject.trim()}`);
  const body = encodeURIComponent(
    [
      `Full Name: ${data.fullName.trim()}`,
      `Phone Number: ${data.phone.trim()}`,
      `Email Address: ${data.email.trim()}`,
      '',
      'Message:',
      data.message.trim(),
    ].join('\n'),
  );
  return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
}
