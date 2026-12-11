import test from 'node:test';
import assert from 'node:assert/strict';
import { productCategories } from '../data/products';
import {
  buildContactFormWhatsAppMessage,
  buildMailtoUrl,
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  sanitizeWhatsAppNumber,
} from './whatsapp';

test('sanitizeWhatsAppNumber strips spaces, pluses, and punctuation', () => {
  assert.equal(sanitizeWhatsAppNumber('+971 50-123 4567'), '971501234567');
});

test('buildProductEnquiryMessage matches exact category-specific format', () => {
  assert.equal(
    buildProductEnquiryMessage('Pipes & Fittings'),
    'Hello JABU, I am interested in your Pipes & Fittings products. Please share more details.',
  );
});

test('buildWhatsAppUrl encodes spaces and ampersands properly', () => {
  const url = buildWhatsAppUrl(
    buildProductEnquiryMessage('Pipes & Fittings'),
    '+971 50 111 2222',
  );
  assert.equal(
    url,
    'https://wa.me/971501112222?text=Hello%20JABU%2C%20I%20am%20interested%20in%20your%20Pipes%20%26%20Fittings%20products.%20Please%20share%20more%20details.',
  );
});

test('all 13 required building material categories exist with unique IDs and items', () => {
  assert.equal(productCategories.length, 13);
  const ids = new Set(productCategories.map((c) => c.id));
  assert.equal(ids.size, 13);

  const expectedTitles = [
    'Pipes & Fittings',
    'Paints',
    'Electrical Materials',
    'Water Pumps',
    'Cement, Sand & Aggregates',
    'Tile Adhesives & Accessories',
    'Gypsum Boards',
    'Gypsum Channels',
    'Access Panels',
    'Gypsum Joint Compounds',
    'Waterproofing Chemicals',
    'Water Heaters',
    'Bathroom Fittings & Accessories',
  ];

  assert.deepEqual(
    productCategories.map((c) => c.title),
    expectedTitles,
  );
});

test('buildContactFormWhatsAppMessage and buildMailtoUrl preserve user fields', () => {
  const sample = {
    fullName: 'Sara Hassan',
    phone: '+971 55 987 6543',
    email: 'sara@example.ae',
    subject: 'Gypsum Boards',
    message: 'Need details for FR and MR gypsum boards.',
  };

  const waText = buildContactFormWhatsAppMessage(sample);
  assert.ok(waText.includes('Sara Hassan'));
  assert.ok(waText.includes('Gypsum Boards'));

  const mailto = buildMailtoUrl(sample);
  assert.ok(mailto.startsWith('mailto:jabutradinguae@gmail.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent('Gypsum Boards')));
});
