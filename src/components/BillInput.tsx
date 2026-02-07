interface BillInputProps {
  bill: number;
  setBill: (value: number) => void;
}

export default function BillInput({ bill, setBill }: BillInputProps) {
  return (
    <div className="input-group">
      <label htmlFor="bill">Bill</label>
      <div className="input-wrapper">
        <span className="input-icon">$</span>
        <input
          id="bill"
          type="number"
          placeholder="0"
          value={bill || ""}
          onChange={(e) => setBill(parseFloat(e.target.value) || 0)}
          className="input"
        />
      </div>
    </div>
  );
}
