interface ResultsProps {
  tipAmount: number;
  totalPerPerson: number;
}

export default function Results({ tipAmount, totalPerPerson }: ResultsProps) {
  return (
    <div className="results">
      <div className="result-row">
        <div className="result-label">
          <p className="result-title">Tip Amount</p>
          <p className="result-subtitle">/ person</p>
        </div>
        <p className="result-value">${tipAmount.toFixed(2)}</p>
      </div>
      <div className="result-row">
        <div className="result-label">
          <p className="result-title">Total</p>
          <p className="result-subtitle">/ person</p>
        </div>
        <p className="result-value">${totalPerPerson.toFixed(2)}</p>
      </div>
    </div>
  );
}
