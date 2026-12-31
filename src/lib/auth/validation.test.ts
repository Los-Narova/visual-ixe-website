import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateFullName,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
  validateToken,
} from './validation.ts';

test('validateFullName accepts valid full names', () => {
  const result = validateFullName('Alex Vance');
  assert.equal(result.isValid, true);
  assert.equal(result.error, undefined);
});

test('validateFullName rejects empty names and too short names', () => {
  assert.equal(validateFullName('').isValid, false);
  assert.equal(validateFullName('   ').isValid, false);
  assert.equal(validateFullName('A').isValid, false);
});

test('validateEmail handles valid email addresses', () => {
  assert.equal(validateEmail('alex.vance@example.com').isValid, true);
  assert.equal(validateEmail('founder@orbitseize.com').isValid, true);
  assert.equal(validateEmail('user+tag@domain.co.uk').isValid, true);
});

test('validateEmail rejects invalid formats', () => {
  assert.equal(validateEmail('').isValid, false);
  assert.equal(validateEmail('plainaddress').isValid, false);
  assert.equal(validateEmail('@missingusername.com').isValid, false);
  assert.equal(validateEmail('user@missingdomain').isValid, false);
});

test('validatePassword enforces length and character rules', () => {
  // Too short
  const shortResult = validatePassword('Pass1');
  assert.equal(shortResult.isValid, false);

  // Missing number
  const noNumberResult = validatePassword('PasswordOnly');
  assert.equal(noNumberResult.isValid, false);

  // Missing letter
  const noLetterResult = validatePassword('1234567890');
  assert.equal(noLetterResult.isValid, false);

  // Valid password
  const validResult = validatePassword('SecurePass2026!');
  assert.equal(validResult.isValid, true);
  assert.equal(validResult.errors?.length, 0);
});

test('validatePasswordConfirmation checks equality', () => {
  assert.equal(validatePasswordConfirmation('secret123', 'secret123').isValid, true);
  assert.equal(validatePasswordConfirmation('secret123', 'different123').isValid, false);
  assert.equal(validatePasswordConfirmation('secret123', '').isValid, false);
});

test('validateToken checks token structure', () => {
  assert.equal(validateToken('tok_valid_reset_123').isValid, true);
  assert.equal(validateToken('').isValid, false);
  assert.equal(validateToken('123').isValid, false);
});
