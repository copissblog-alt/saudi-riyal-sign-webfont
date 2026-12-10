import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { price, priceHtml, RIYAL } from '../js/index.js';

const cases = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url)));

test('same strings as the PHP helper', () => {
  for (const [amount, digits, want] of cases) assert.equal(price(amount, { digits }), want);
});

test('fallback and html', () => {
  assert.equal(price(5, { fallback: true }), '5.00 ر.س');
  assert.equal(priceHtml(25), `<span class="price" dir="ltr">${RIYAL} 25.00</span>`);
});
