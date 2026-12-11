import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hasValidationErrors,
  validateContactForm,
  type ContactFormData,
} from './validation';

const validPayload: ContactFormData = {
  fullName: 'Ahmed Al Mansoori',
  phone: '+971 50 123 4567',
  email: 'ahmed@example.ae',
  subject: 'Pipes & Fittings Enquiry',
  message: 'We require PPR and UPVC piping specifications for a commercial project in Sharjah.',
};

test('validateContactForm passes for complete valid contact details', () => {
  const errors = validateContactForm(validPayload);
  assert.equal(hasValidationErrors(errors), false);
  assert.deepEqual(errors, {});
});

test('validateContactForm catches all empty required fields', () => {
  const errors = validateContactForm({
    fullName: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);
});

test('validateContactForm rejects invalid email and too-short phone number', () => {
  const errors = validateContactForm({
    ...validPayload,
    email: 'invalid-email@',
    phone: '12345',
  });
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.equal(errors.fullName, undefined);
});

test('validateContactForm enforces minimum message length', () => {
  const errors = validateContactForm({
    ...validPayload,
    message: 'Hi',
  });
  assert.ok(errors.message);
});
