export const LOAN_LIMITS = {
  amount: {
    min: 1000,
    max: 10000000, // ₹1 Crore
    defaultValue: '500000',
  },
  rate: {
    min: 0,
    max: 50,
    defaultValue: '10.5',
  },
  tenure: {
    min: 1,
    max: 30,
    defaultValue: '5',
  },
};

export const DEFAULT_LOAN_INPUTS = {
  amount: LOAN_LIMITS.amount.defaultValue,
  rate: LOAN_LIMITS.rate.defaultValue,
  tenure: LOAN_LIMITS.tenure.defaultValue,
};

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric value in Indian Rupees (₹) using Indian numbering groups.
 * @param {number} value
 * @returns {string}
 */
export function formatINR(value) {
  if (!Number.isFinite(value)) {
    return '₹0';
  }
  return inrFormatter.format(value);
}

/**
 * Parses and validates raw form inputs for amount, annual interest rate, and tenure.
 * Accepts strings or numbers so controlled inputs can represent empty/partial values cleanly.
 *
 * @param {{ amount: string|number, rate: string|number, tenure: string|number }} inputs
 * @returns {{
 *   isValid: boolean,
 *   errors: { amount: string, rate: string, tenure: string },
 *   values: { amount: number|null, rate: number|null, tenure: number|null }
 * }}
 */
export function validateLoanInputs(inputs) {
  const errors = {
    amount: '',
    rate: '',
    tenure: '',
  };

  const rawAmount = String(inputs?.amount ?? '').trim();
  const rawRate = String(inputs?.rate ?? '').trim();
  const rawTenure = String(inputs?.tenure ?? '').trim();

  const amount = rawAmount === '' ? NaN : Number(rawAmount);
  const rate = rawRate === '' ? NaN : Number(rawRate);
  const tenure = rawTenure === '' ? NaN : Number(rawTenure);

  if (rawAmount === '') {
    errors.amount = 'Loan amount is required.';
  } else if (!Number.isFinite(amount)) {
    errors.amount = 'Please enter a valid numeric loan amount.';
  } else if (amount < LOAN_LIMITS.amount.min) {
    errors.amount = `Loan amount must be at least ${formatINR(LOAN_LIMITS.amount.min)}.`;
  } else if (amount > LOAN_LIMITS.amount.max) {
    errors.amount = `Loan amount cannot exceed ${formatINR(LOAN_LIMITS.amount.max)} (₹1 Crore).`;
  }

  if (rawRate === '') {
    errors.rate = 'Interest rate is required.';
  } else if (!Number.isFinite(rate)) {
    errors.rate = 'Please enter a valid numeric interest rate.';
  } else if (rate < LOAN_LIMITS.rate.min) {
    errors.rate = 'Interest rate cannot be negative.';
  } else if (rate > LOAN_LIMITS.rate.max) {
    errors.rate = `Interest rate cannot exceed ${LOAN_LIMITS.rate.max}% p.a.`;
  }

  if (rawTenure === '') {
    errors.tenure = 'Loan tenure is required.';
  } else if (!Number.isFinite(tenure)) {
    errors.tenure = 'Please enter a valid tenure in years.';
  } else if (tenure <= 0) {
    errors.tenure = 'Tenure must be greater than 0 years.';
  } else if (!Number.isInteger(tenure)) {
    errors.tenure = 'Tenure must be a whole number of years.';
  } else if (tenure < LOAN_LIMITS.tenure.min) {
    errors.tenure = `Tenure must be at least ${LOAN_LIMITS.tenure.min} year.`;
  } else if (tenure > LOAN_LIMITS.tenure.max) {
    errors.tenure = `Tenure cannot exceed ${LOAN_LIMITS.tenure.max} years.`;
  }

  const isValid = !errors.amount && !errors.rate && !errors.tenure;

  return {
    isValid,
    errors,
    values: {
      amount: errors.amount ? null : amount,
      rate: errors.rate ? null : rate,
      tenure: errors.tenure ? null : tenure,
    },
  };
}

/**
 * Calculates Monthly EMI, Total Interest, and Total Payment.
 *
 * Standard formula:
 *   EMI = P * R * (1 + R)^N / ((1 + R)^N - 1)
 * where:
 *   P = principal loan amount
 *   R = monthly interest rate (annualRate / 12 / 100)
 *   N = total monthly installments (tenureYears * 12)
 *
 * Special case: When annualRate === 0, EMI = P / N and totalInterest = 0.
 *
 * @param {number} principal
 * @param {number} annualRate
 * @param {number} tenureYears
 * @returns {{
 *   monthlyEMI: number,
 *   principal: number,
 *   totalInterest: number,
 *   totalPayment: number,
 *   months: number
 * } | null}
 */
export function calculateEMI(principal, annualRate, tenureYears) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(tenureYears) ||
    principal <= 0 ||
    annualRate < 0 ||
    tenureYears <= 0 ||
    !Number.isInteger(tenureYears)
  ) {
    return null;
  }

  const months = tenureYears * 12;

  if (annualRate === 0) {
    const rawMonthlyEMI = principal / months;
    const roundedPrincipal = Math.round(principal);
    return {
      monthlyEMI: Math.round(rawMonthlyEMI),
      principal: roundedPrincipal,
      totalInterest: 0,
      totalPayment: roundedPrincipal,
      months,
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  const growthFactor = Math.pow(1 + monthlyRate, months);
  const rawMonthlyEMI = (principal * monthlyRate * growthFactor) / (growthFactor - 1);

  if (!Number.isFinite(rawMonthlyEMI)) {
    return null;
  }

  const monthlyEMI = Math.round(rawMonthlyEMI);
  const totalPayment = Math.round(rawMonthlyEMI * months);
  const roundedPrincipal = Math.round(principal);
  const totalInterest = Math.max(0, totalPayment - roundedPrincipal);

  return {
    monthlyEMI,
    principal: roundedPrincipal,
    totalInterest,
    totalPayment,
    months,
  };
}

