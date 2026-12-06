## Ex06 BMI Calculator

## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM

## App.jsx
```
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
```

## App.css
```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #101828;
}

.main-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
  background: linear-gradient(135deg, #101828, #263b55);
}

.calculator {
  width: 380px;
  background: white;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 10px 35px rgba(0,0,0,0.3);
}

.calculator h1 {
  text-align: center;
  color: #16a085;
  font-size: 32px;
}

.tagline {
  text-align: center;
  color: #888;
  margin-bottom: 25px;
}

.calculator h2 {
  margin-bottom: 20px;
  color: #263238;
}

label {
  display: block;
  margin: 15px 0 8px;
  font-weight: bold;
  color: #333;
}

input {
  width: 100%;
  padding: 13px;
  border: 1px solid #ddd;
  border-radius: 9px;
  font-size: 15px;
  outline: none;
}

input:focus {
  border-color: #16a085;
}

.gender {
  display: flex;
  gap: 10px;
}

.gender button {
  flex: 1;
  padding: 12px;
  border: 1px solid #16a085;
  background: white;
  color: #16a085;
  border-radius: 8px;
  cursor: pointer;
}

.gender button.active {
  background: #16a085;
  color: white;
}

.calculate,
.reset {
  width: 100%;
  padding: 13px;
  border: none;
  border-radius: 9px;
  margin-top: 18px;
  font-size: 16px;
  cursor: pointer;
}

.calculate {
  background: #16a085;
  color: white;
}

.calculate:hover {
  background: #12816c;
}

.reset {
  background: #e9ecef;
  color: #333;
  margin-top: 10px;
}

.result {
  margin-top: 25px;
  padding: 20px;
  background: #e8f8f5;
  text-align: center;
  border-radius: 12px;
}

.result h1 {
  font-size: 40px;
  margin: 10px;
  color: #16a085;
}

.result h3 {
  color: #333;
  margin-bottom: 10px;
}

.result p {
  font-size: 12px;
  color: #666;
}

footer {
  text-align: center;
  color: #999;
  margin-top: 25px;
  font-size: 13px;
}
```

## Main.jsx
```
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```


## OUTPUT

<img width="490" height="730" alt="image" src="https://github.com/user-attachments/assets/145f1d28-ed3b-4b7e-9f06-4252638dc3c7" />



## RESULT
The program for creating BMI Calculator using React Router is executed successfully.
