import { useState } from "react";
import "./App.css";
import BillInput from "./components/BillInput";
import TipSelector from "./components/TipSelector";
import PeopleInput from "./components/PeopleInput";
import Results from "./components/Results";

function App() {
  const [bill, setBill] = useState<number>(0);
  const [tipPercentage, setTipPercentage] = useState<number>(15);
  const [people, setPeople] = useState<number>(1);

  const tipAmount = (bill * tipPercentage) / 100 / people;
  const totalPerPerson = (bill + (bill * tipPercentage) / 100) / people;

  const handleReset = () => {
    setBill(0);
    setTipPercentage(15);
    setPeople(1);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>SPLI</h1>
          <h2>TTER</h2>
        </header>

        <main className="calculator">
          <section className="inputs">
            <BillInput bill={bill} setBill={setBill} />
            <TipSelector
              tipPercentage={tipPercentage}
              setTipPercentage={setTipPercentage}
            />
            <PeopleInput people={people} setPeople={setPeople} />
          </section>

          <section className="results-section">
            <Results tipAmount={tipAmount} totalPerPerson={totalPerPerson} />
            <button className="reset-btn" onClick={handleReset}>
              RESET
            </button>
          </section>
        </main>
      </div>

      <div className="attribution">
        Challenge by{" "}
        <a
          href="https://www.frontendmentor.io?ref=challenge"
          target="_blank"
          rel="noopener noreferrer"
        >
          Frontend Mentor
        </a>
        . Coded by <a href="#">Generalissimo</a>.
      </div>
    </div>
  );
}

export default App;
