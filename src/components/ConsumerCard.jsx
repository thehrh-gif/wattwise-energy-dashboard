import { useState } from "react";

function ConsumerCard({
    id,
    name,
    location,
    units,
    rate,
    onDelete,
    onUpdate
}) {

    const [isEditing, setIsEditing] = useState(false);

    const [editName, setEditName] = useState(name);
    const [editLocation, setEditLocation] = useState(location);
    const [editUnits, setEditUnits] = useState(units);
    const [editRate, setEditRate] = useState(rate);

    const energyCharges = units * rate;
    const tax = energyCharges * 0.05;
    const fixedCharges = 150;
    const totalBill = energyCharges + tax + fixedCharges;

    function handleSave() {

        if (
            !editName.trim() ||
            !editLocation.trim() ||
            editUnits === "" ||
            editRate === "" ||
            Number(editUnits) < 0 ||
            Number(editRate) <= 0
        ) {
            alert("Please enter valid details");
            return;
        }

        onUpdate({
            id,
            name: editName.trim(),
            location: editLocation.trim(),
            units: Number(editUnits),
            rate: Number(editRate)
        });

        setIsEditing(false);
    }

    function handleCancel() {
        setEditName(name);
        setEditLocation(location);
        setEditUnits(units);
        setEditRate(rate);
        setIsEditing(false);
    }

    return (
        <div className="consumer-card">

            {isEditing ? (

                <div className="edit-form">

                    <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                    />

                    <input
                        type="text"
                        value={editLocation}
                        onChange={(e) => setEditLocation(e.target.value)}
                    />

                    <input
                        type="number"
                        value={editUnits}
                        onChange={(e) => setEditUnits(e.target.value)}
                    />

                    <input
                        type="number"
                        value={editRate}
                        onChange={(e) => setEditRate(e.target.value)}
                    />

                    <button
                        className="save-btn"
                        onClick={handleSave}
                    >
                        Save
                    </button>

                    <button
                        className="cancel-btn"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>

                </div>

            ) : (

                <>
                    <h3>{name}</h3>

                    <p>Consumer ID: {id}</p>
                    <p>Location: {location}</p>
                    <p>Consumption: {units} kWh</p>
                    <p>Rate: ₹{rate}/unit</p>

                    <h3>₹{totalBill.toFixed(2)}</h3>

                    <span className={
                        units > 300 ? "high" : "normal"
                    }>
                        {units > 300
                            ? "High Consumption"
                            : "Normal Consumption"}
                    </span>

                    <div className="card-actions">

                        <button
                            className="edit-btn"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() => onDelete(id)}
                        >
                            Delete
                        </button>

                    </div>
                </>
            )}

        </div>
    );
}

export default ConsumerCard;