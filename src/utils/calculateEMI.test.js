import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateEMI,
  validateLoanInputs,
  formatINR,
  LOAN_LIMITS,
} from './calculateEMI.js';

test('calculates standard EMI accurately for 5L at 10.5% for 5 years', () => {
  const result = calculateEMI(500000, 10.5, 5);
  assert.deepEqual(result, {
    monthlyEMI: 10747,
    principal: 500000,
    totalInterest: 144817,
    totalPayment: 644817,
    months: 60,
  });
});

test('handles zero interest rate edge case cleanly', () => {
  const result = calculateEMI(120000, 0, 2);
  assert.deepEqual(result, {
    monthlyEMI: 5000,
    principal: 120000,
    totalInterest: 0,
    totalPayment: 120000,
    months: 24,
  });
});

test('handles zero interest rate with non-divisible principal without negative interest', () => {
  const result = calculateEMI(10000, 0, 1);
  assert.equal(result.monthlyEMI, 833);
  assert.equal(result.totalInterest, 0);
  assert.equal(result.totalPayment, 10000);
});

test('rejects invalid inputs to calculateEMI', () => {
  assert.equal(calculateEMI(0, 10, 5), null);
  assert.equal(calculateEMI(-1000, 10, 5), null);
  assert.equal(calculateEMI(100000, -1, 5), null);
  assert.equal(calculateEMI(100000, 10, 0), null);
  assert.equal(calculateEMI(100000, 10, 2.5), null);
  assert.equal(calculateEMI(NaN, 10, 5), null);
});

test('validates required, minimum, maximum, and integer tenure boundaries', () => {
  const emptyResult = validateLoanInputs({ amount: '', rate: '', tenure: '' });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.amount);
  assert.ok(emptyResult.errors.rate);
  assert.ok(emptyResult.errors.tenure);

  const belowMin = validateLoanInputs({ amount: '500', rate: '-1', tenure: '0' });
  assert.equal(belowMin.isValid, false);
  assert.ok(belowMin.errors.amount.includes('1,000'));
  assert.ok(belowMin.errors.rate.includes('negative'));
  assert.ok(belowMin.errors.tenure.includes('greater than 0'));

  const aboveMax = validateLoanInputs({
    amount: String(LOAN_LIMITS.amount.max + 1),
    rate: String(LOAN_LIMITS.rate.max + 0.5),
    tenure: String(LOAN_LIMITS.tenure.max + 1),
  });
  assert.equal(aboveMax.isValid, false);
  assert.ok(aboveMax.errors.amount);
  assert.ok(aboveMax.errors.rate);
  assert.ok(aboveMax.errors.tenure);

  const fractionalTenure = validateLoanInputs({
    amount: '500000',
    rate: '10.5',
    tenure: '2.5',
  });
  assert.equal(fractionalTenure.isValid, false);
  assert.ok(fractionalTenure.errors.tenure.includes('whole number'));

  const validZeroRate = validateLoanInputs({
    amount: '1000',
    rate: '0',
    tenure: '1',
  });
  assert.equal(validZeroRate.isValid, true);
  assert.deepEqual(validZeroRate.values, { amount: 1000, rate: 0, tenure: 1 });
});

test('formats currency in Indian numbering system', () => {
  assert.equal(formatINR(500000), '₹5,00,000');
  assert.equal(formatINR(10000000), '₹1,00,00,000');
  assert.equal(formatINR(10747), '₹10,747');
});

