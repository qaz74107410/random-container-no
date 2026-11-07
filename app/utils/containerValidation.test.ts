import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  generateContainerNumber,
  isValidContainerNumber,
} from './containerValidation';

const VALID_CATEGORIES = ['U', 'J', 'Z'] as const;

test('generated numbers use only ISO 6346 category identifiers U, J, or Z', () => {
  const categories = new Set<string>();

  for (let i = 0; i < 200; i++) {
    const number = generateContainerNumber();
    const category = number[3];
    categories.add(category);
    assert.ok(
      VALID_CATEGORIES.includes(category as (typeof VALID_CATEGORIES)[number]),
      `expected category U, J, or Z, got ${category} in ${number}`,
    );
    assert.equal(isValidContainerNumber(number), true, `${number} should be valid`);
  }

  assert.ok(categories.size >= 1);
});

test('uses a requested category identifier when it is U, J, or Z', () => {
  for (const category of VALID_CATEGORIES) {
    const number = generateContainerNumber({ 3: category });
    assert.equal(number[3], category);
    assert.equal(isValidContainerNumber(number), true);
  }
});

test('ignores invalid category identifiers and still generates U, J, or Z', () => {
  const number = generateContainerNumber({ 3: 'A' });
  assert.ok(VALID_CATEGORIES.includes(number[3] as (typeof VALID_CATEGORIES)[number]));
  assert.equal(isValidContainerNumber(number), true);
});

test('rejects numbers whose category identifier is not U, J, or Z', () => {
  // ABCA0000001 has a correct ISO 6346 check digit, but A is not a category.
  assert.equal(isValidContainerNumber('ABCA0000001'), false);
});
