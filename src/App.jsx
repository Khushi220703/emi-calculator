import { useState } from 'react';
import LoanForm from './components/LoanForm.jsx';
import EMIResult from './components/EMIResult.jsx';
import {
  calculateEMI,
  DEFAULT_LOAN_INPUTS,
  validateLoanInputs,
} from './utils/calculateEMI.js';
import './App.css';

export function App() {
  const [inputs, setInputs] = useState(DEFAULT_LOAN_INPUTS);

  const validation = validateLoanInputs(inputs);
  const result = validation.isValid
    ? calculateEMI(
        validation.values.amount,
        validation.values.rate,
        validation.values.tenure
      )
    : null;

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setInputs(DEFAULT_LOAN_INPUTS);
  };

  return (
    <main className="app-shell">
      <section className="calculator-card" aria-labelledby="calculator-title">
        <header className="calculator-header">
          <div className="calculator-badge">React</div>
          <h1 id="calculator-title" className="calculator-title">
            Loan EMI Calculator
          </h1>
          <p className="calculator-subtitle">
            Calculate your monthly loan payments instantly
          </p>
        </header>

        <div className="calculator-grid">
          <LoanForm
            inputs={inputs}
            errors={validation.errors}
            onInputChange={handleInputChange}
            onReset={handleReset}
          />
          <EMIResult result={result} hasErrors={!validation.isValid} />
        </div>
      </section>
    </main>
  );
}

export default App;
