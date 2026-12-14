# Loan EMI Calculator

A clean, responsive Loan EMI Calculator built with **React + Vite** that computes Monthly EMI, Total Interest, and Total Payment in real time with Indian Rupee (`₹`) formatting and thorough input validation.

## Features

- **Instant EMI Calculation:** Live updates as you type loan amount, annual interest rate, or tenure.
- **Indian Currency Formatting:** Uses `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })` for readable `₹` grouping (e.g. `₹5,00,000`).
- **Input Validation & Edge-Case Handling:**
  - Enforces required values, numeric checks, and min/max bounds.
  - Rejects negative numbers, `NaN`, zero/negative tenure, and fractional years.
  - Explicitly handles `0%` interest (`EMI = P / N`, `Total Interest = ₹0`).
- **Accessible UI:** Proper `<label htmlFor>`, `aria-invalid`, `aria-describedby`, `role="alert"` validation messages, and `aria-live="polite"` result updates.
- **Reset Action:** One-click reset back to default loan inputs (`₹5,00,000`, `10.5% p.a.`, `5 years`).
- **Responsive Design:** Two-column desktop layout that stacks cleanly on mobile viewports.

## EMI Calculation Formula

Standard reducing-balance EMI formula:

$$\text{EMI} = \frac{P \times R \times (1 + R)^N}{(1 + R)^N - 1}$$

Where:
- $P$ = Principal loan amount
- $R$ = Monthly interest rate ($\text{annualRate} / 12 / 100$)
- $N$ = Total number of monthly installments ($\text{tenureYears} \times 12$)

Derived totals:
- $\text{Total Payment} = \text{EMI} \times N$
- $\text{Total Interest} = \text{Total Payment} - P$

Special case ($R = 0$):
- $\text{EMI} = \frac{P}{N}$
- $\text{Total Interest} = 0$
- $\text{Total Payment} = P$

## Validation Rules & Assumptions

| Field | Minimum | Maximum | Notes |
| --- | --- | --- | --- |
| Loan Amount (`₹`) | `1,000` | `1,00,00,000` (₹1 Crore) | Required numeric value |
| Interest Rate (`% p.a.`) | `0` | `50` | Supports decimals and `0%` interest |
| Tenure (`years`) | `1` | `30` | Whole years only (converted to `years × 12` months) |

**Rounding note:** Monthly EMI and Total Payment are rounded to the nearest whole rupee from the unrounded formula values, and Total Interest is computed as `Math.max(0, totalPayment - principal)` so displayed values stay consistent even at very small interest rates.

## Project Structure

```text
loan-emi-calculator/
├── public/
├── src/
│   ├── components/
│   │   ├── EMIResult.jsx
│   │   ├── InputField.jsx
│   │   └── LoanForm.jsx
│   ├── utils/
│   │   ├── calculateEMI.js
│   │   └── calculateEMI.test.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
cd loan-emi-calculator
npm install
npm run dev
```

### Run Unit Tests

```bash
npm test
```

### Production Build & Lint

```bash
npm run lint
npm run build
```
