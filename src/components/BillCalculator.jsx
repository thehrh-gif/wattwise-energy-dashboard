import { useState } from "react";

function BillCalculator() {

    const [units, setUnits] = useState("");
    const [rate, setRate] = useState("");
    const [bill, setBill] = useState(null);
    const [error, setError] = useState("");

    function calculateBill() {

        if (units === "" || rate === "") {
            setError("Please fill all fields");
            setBill(null);
            return;
        }

        if (Number(units) < 0 || Number(rate) <= 0) {
            setError("Please enter valid values");
            setBill(null);
            return;
        }

        const energyCharges = Number(units) * Number(rate);
        const fixedCharges = 150;
        const tax = energyCharges * 0.05;

        const totalBill = energyCharges + fixedCharges + tax;

        setBill(totalBill);
        setError("");
    }

    function resetCalculator() {
        setUnits("");
        setRate("");
        setBill(null);
        setError("");
    }

    return (
        <div>
            <h2>Electricity Bill Calculator</h2>

            <input
                type="number"
                placeholder="Enter units"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Enter rate"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
            />

            <br /><br />

            <button onClick={calculateBill}>
                Calculate Bill
            </button>

            <button onClick={resetCalculator}>
                Reset
            </button>

            {error && (
                <p style={{ color: "red" }}>
                    {error}
                </p>
            )}

            {bill !== null && (
                <h3 style={{ color: "green" }}>
                    Total Bill: ₹{bill.toFixed(2)}
                </h3>
            )}

        </div>
    );
}

export default BillCalculator;