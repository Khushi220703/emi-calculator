import { formatINR } from '../utils/calculateEMI.js';

export function EMIResult({ result, hasErrors }) {
  if (hasErrors || !result) {
    return (
      <section className="emi-result emi-result--invalid" aria-live="polite" aria-label="EMI Summary">
        <div className="emi-result__empty">
          <p className="emi-result__empty-title">Enter valid loan details</p>
          <p className="emi-result__empty-text">
            Fix the highlighted input fields to calculate your monthly EMI, total interest, and total payable amount.
          </p>
        </div>
      </section>
    );
  }

  const principalRatio =
    result.totalPayment > 0 ? Math.round((result.principal / result.totalPayment) * 100) : 100;
  const interestRatio = 100 - principalRatio;

  return (
    <section className="emi-result" aria-live="polite" aria-label="EMI Summary">
      <div className="emi-result__hero">
        <span className="emi-result__eyebrow">Your Monthly EMI</span>
        <strong className="emi-result__amount" data-testid="monthly-emi">
          {formatINR(result.monthlyEMI)}
        </strong>
        <span className="emi-result__tenure-note">
          Payable across {result.months} monthly installments
        </span>
      </div>

      <dl className="emi-result__breakdown">
        <div className="emi-result__row">
          <dt>Principal Amount</dt>
          <dd data-testid="principal-amount">{formatINR(result.principal)}</dd>
        </div>
        <div className="emi-result__row">
          <dt>Total Interest</dt>
          <dd className="emi-result__interest" data-testid="total-interest">
            {formatINR(result.totalInterest)}
          </dd>
        </div>
        <div className="emi-result__row emi-result__row--total">
          <dt>Total Payment</dt>
          <dd data-testid="total-payment">{formatINR(result.totalPayment)}</dd>
        </div>
      </dl>

      <div className="emi-result__split" aria-label="Principal and interest split">
        <div className="emi-result__bar" role="presentation">
          <div
            className="emi-result__bar-principal"
            style={{ width: `${principalRatio}%` }}
          />
          <div
            className="emi-result__bar-interest"
            style={{ width: `${interestRatio}%` }}
          />
        </div>
        <div className="emi-result__legend">
          <span className="emi-result__legend-item">
            <span className="emi-result__dot emi-result__dot--principal" aria-hidden="true" />
            Principal ({principalRatio}%)
          </span>
          <span className="emi-result__legend-item">
            <span className="emi-result__dot emi-result__dot--interest" aria-hidden="true" />
            Interest ({interestRatio}%)
          </span>
        </div>
      </div>
    </section>
  );
}

export default EMIResult;

