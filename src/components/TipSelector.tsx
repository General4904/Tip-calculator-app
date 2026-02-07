import { useState } from "react";

interface TipSelectorProps {
  tipPercentage: number;
  setTipPercentage: (value: number) => void;
}

const TIP_OPTIONS = [5, 10, 15, 25, 50];

export default function TipSelector({
  tipPercentage,
  setTipPercentage,
}: TipSelectorProps) {
  const [isCustom, setIsCustom] = useState(false);

  const handleCustomInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setTipPercentage(value);
  };

  const handlePreset = (percent: number) => {
    setTipPercentage(percent);
    setIsCustom(false);
  };

  const handleCustomClick = () => {
    setIsCustom(true);
  };

  return (
    <div className="input-group">
      <label>Select Tip %</label>
      <div className="tip-buttons">
        {TIP_OPTIONS.map((percent) => (
          <button
            key={percent}
            className={`tip-btn ${tipPercentage === percent && !isCustom ? "active" : ""}`}
            onClick={() => handlePreset(percent)}
          >
            {percent}%
          </button>
        ))}
        <div className="custom-input-wrapper">
          <input
            type="number"
            placeholder="Custom"
            value={isCustom ? tipPercentage : ""}
            onChange={handleCustomInput}
            onFocus={handleCustomClick}
            className="input custom-input"
          />
        </div>
      </div>
    </div>
  );
}
