
import React, { useState } from "react";
import "./App.css";

function App() {
  const [gender, setGender] = useState("Male");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!age || !height || !weight ||
        age <= 0 || height <= 0 || weight <= 0) {
      alert("Please enter all valid details!");
      return;
    }

    const h = height / 100;
    const value = weight / (h * h);

    setBmi(value.toFixed(2));

    if (value < 18.5) {
      setCategory("Underweight");
    } else if (value < 25) {
      setCategory("Normal Weight");
    } else if (value < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obesity Range");
    }
  };

  const resetForm = () => {
    setGender("Male");
    setAge("");
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="main-container">
      <div className="calculator">

        <h1>FitTrack</h1>
        <p className="tagline">
          Your Personal BMI Calculator
        </p>

        <h2>Enter Your Details</h2>

        <label>Gender</label>
        <div className="gender">
          <button
            className={gender === "Male" ? "active" : ""}
            onClick={() => setGender("Male")}
          >
            Male
          </button>

          <button
            className={gender === "Female" ? "active" : ""}
            onClick={() => setGender("Female")}
          >
            Female
          </button>
        </div>

        <label>Age</label>
        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <label>Height (cm)</label>
        <input
          type="number"
          placeholder="Enter height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          placeholder="Enter weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <button className="calculate" onClick={calculateBMI}>
          Calculate BMI
        </button>

        <button className="reset" onClick={resetForm}>
          Reset
        </button>

        {bmi !== null && (
          <div className="result">
            <h2>Your BMI Result</h2>
            <h1>{bmi}</h1>
            <h3>{category}</h3>
            <p>BMI is a general screening measure.</p>
          </div>
        )}

        <footer>
          Stay Healthy | Stay Fit
        </footer>

      </div>
    </div>
  );
}

export default App;
