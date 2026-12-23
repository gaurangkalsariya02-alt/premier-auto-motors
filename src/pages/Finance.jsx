import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Finance.css";

function Finance() {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(9);
  const [years, setYears] = useState(5);

  const monthlyRate = rate / 12 / 100;
  const months = years * 12;

  const emi =
    (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalAmount = emi * months;
  const totalInterest = totalAmount - amount;

  return (
    <div className="finance-page">
      <div className="finance-header">
        <h1>Car Finance & EMI</h1>
        <p>Calculate your monthly car loan EMI easily.</p>
      </div>

      <div className="finance-box">
        <div className="finance-inputs">
          <div className="input-group">
            <label>Loan Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>Interest Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>Loan Years</label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="finance-result">
          <div className="result-item">
            <span>Monthly EMI</span>
            <h2>₹{Math.round(emi).toLocaleString("en-IN")}</h2>
          </div>

          <div className="result-item">
            <span>Total Interest</span>
            <p>₹{Math.round(totalInterest).toLocaleString("en-IN")}</p>
          </div>

          <div className="result-item">
            <span>Total Amount</span>
            <p>₹{Math.round(totalAmount).toLocaleString("en-IN")}</p>
          </div>

          <Link to="/contact" className="finance-btn">
            Apply Now
          </Link>
        </div>
      </div>

      <div className="finance-info">
        <div className="info-card">
          <h3>Low Interest</h3>
          <p>Car loans starting from 8.5% interest rate.</p>
        </div>

        <div className="info-card">
          <h3>Fast Approval</h3>
          <p>Quick loan approval with simple documents.</p>
        </div>

        <div className="info-card">
          <h3>Flexible Time</h3>
          <p>Choose loan time from 1 year to 7 years.</p>
        </div>
      </div>
    </div>
  );
}

export default Finance;