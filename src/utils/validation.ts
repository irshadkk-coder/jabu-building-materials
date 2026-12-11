export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGIT_MIN = 7;
const PHONE_DIGIT_MAX = 15;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const fullName = data.fullName.trim();
  const phone = data.phone.trim();
  const email = data.email.trim();
  const subject = data.subject.trim();
  const message = data.message.trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (digitsOnly.length < PHONE_DIGIT_MIN || digitsOnly.length > PHONE_DIGIT_MAX) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please specify a subject for your enquiry.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please describe the materials or details you require.';
  } else if (message.length < 10) {
    errors.message = 'Please provide at least 10 characters so we can assist you.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
