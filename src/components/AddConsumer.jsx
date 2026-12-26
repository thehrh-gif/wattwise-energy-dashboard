import { useState } from "react";

function AddConsumer({ consumers, setConsumers }) {

    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [units, setUnits] = useState("");
    const [rate, setRate] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {

        e.preventDefault();

        if (
            !name.trim() ||
            !location.trim() ||
            units === "" ||
            rate === ""
        ) {
            setError("Please fill all fields");
            return;
        }

        if (Number(units) < 0 || Number(rate) <= 0) {
            setError("Please enter valid consumption and rate");
            return;
        }

        const nextId = Math.max(
            0,
            ...consumers.map(c => Number(c.id.slice(1)))
        ) + 1;

        const newConsumer = {
            id: `C${String(nextId).padStart(3, "0")}`,
            name: name.trim(),
            location: location.trim(),
            units: Number(units),
            rate: Number(rate)
        };

        setConsumers([...consumers, newConsumer]);

        setName("");
        setLocation("");
        setUnits("");
        setRate("");
        setError("");
    }

    return (
        <div className="add-consumer">

            <h2>Add New Consumer</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Consumer Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Units Consumed"
                    step="any"
                    value={units}
                    onChange={(e) => setUnits(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Rate per Unit"
                    step="any"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                />

                <button type="submit">
                    + Add Consumer
                </button>

            </form>

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

        </div>
    );
}

export default AddConsumer;