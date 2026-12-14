import InputField from './InputField.jsx';
import { DEFAULT_LOAN_INPUTS, LOAN_LIMITS } from '../utils/calculateEMI.js';

export function LoanForm({ inputs, errors, onInputChange, onReset }) {
  const isAtDefault =
    inputs.amount === DEFAULT_LOAN_INPUTS.amount &&
    inputs.rate === DEFAULT_LOAN_INPUTS.rate &&
    inputs.tenure === DEFAULT_LOAN_INPUTS.tenure;

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form className="loan-form" onSubmit={handleSubmit} noValidate aria-label="Loan details">
      <div className="loan-form__fields">
        <InputField
          id="loan-amount"
          name="amount"
          label="Loan Amount (₹)"
          prefix="₹"
          value={inputs.amount}
          onChange={onInputChange}
          error={errors.amount}
          hint="Minimum ₹1,000 · Maximum ₹1 Crore"
          min={LOAN_LIMITS.amount.min}
          max={LOAN_LIMITS.amount.max}
          step="1000"
          inputMode="numeric"
          placeholder="500000"
        />

        <InputField
          id="interest-rate"
          name="rate"
          label="Interest Rate (% p.a.)"
          suffix="% p.a."
          value={inputs.rate}
          onChange={onInputChange}
          error={errors.rate}
          hint="0% to 50% per annum (supports 0% interest)"
          min={LOAN_LIMITS.rate.min}
          max={LOAN_LIMITS.rate.max}
          step="0.1"
          inputMode="decimal"
          placeholder="10.5"
        />

        <InputField
          id="loan-tenure"
          name="tenure"
          label="Tenure (years)"
          suffix="years"
          value={inputs.tenure}
          onChange={onInputChange}
          error={errors.tenure}
          hint="1 to 30 whole years"
          min={LOAN_LIMITS.tenure.min}
          max={LOAN_LIMITS.tenure.max}
          step="1"
          inputMode="numeric"
          placeholder="5"
        />
      </div>

      <div className="loan-form__actions">
        <button
          type="button"
          className="reset-button"
          onClick={onReset}
          disabled={isAtDefault}
        >
          Reset to Defaults
        </button>
      </div>
    </form>
  );
}

export default LoanForm;

