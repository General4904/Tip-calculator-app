interface PeopleInputProps {
  people: number;
  setPeople: (value: number) => void;
}

export default function PeopleInput({ people, setPeople }: PeopleInputProps) {
  return (
    <div className="input-group">
      <label htmlFor="people">Number of People</label>
      <div className="input-wrapper">
        <span className="input-icon">👥</span>
        <input
          id="people"
          type="number"
          placeholder="0"
          value={people || ""}
          onChange={(e) => {
            const value = parseFloat(e.target.value) || 1;
            setPeople(value > 0 ? value : 1);
          }}
          className="input"
        />
      </div>
    </div>
  );
}
