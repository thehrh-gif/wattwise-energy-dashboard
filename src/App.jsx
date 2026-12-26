import { useState } from "react";
import { Users, Zap, IndianRupee, TriangleAlert, ArrowRight } from "lucide-react";
import Sidebar from "./components/Sidebar";
import MonthlyReport from "./components/MonthlyReport";
import BillCalculator from "./components/BillCalculator";
import AddConsumer from "./components/AddConsumer";
import ConsumptionChart from "./components/ConsumptionChart";
import ConsumerCard from "./components/ConsumerCard";
import initialConsumers from "./data/consumers";
import "./App.css";

const currency = new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR"
});

function loadRecords() {
    try {
        const saved = localStorage.getItem("consumers");
        const rows = saved === null ? initialConsumers : JSON.parse(saved);
        if (Array.isArray(rows) && rows.every(row =>
            typeof row?.name === "string" && typeof row.id === "string" &&
            typeof row.location === "string" && Number.isFinite(row.units) &&
            Number.isFinite(row.rate)
        )) return { rows, writable: true };
    } catch {
        // Keep any unreadable saved data intact.
    }
    return { rows: initialConsumers, writable: false };
}

export default function App() {
    const [start] = useState(loadRecords);
    const [consumers, setConsumerRows] = useState(start.rows);
    const [activePage, setActivePage] = useState("Dashboard");
    const [search, setSearch] = useState("");
    const [storageWarning, setStorageWarning] = useState(!start.writable);

    function setConsumers(update) {

    const updatedConsumers =
        typeof update === "function"
            ? update(consumers)
            : update;

    setConsumerRows(updatedConsumers);

    if (!start.writable) return;

    try {
        localStorage.setItem(
            "consumers",
            JSON.stringify(updatedConsumers)
        );

        setStorageWarning(false);

    } catch {
        setStorageWarning(true);
    }
}

    function navigate(page) {
        setActivePage(page);
        setSearch("");
        window.scrollTo(0, 0);
    }

    function deleteConsumer(id) {
        if (window.confirm("Delete consumer " + id + "?")) {
            setConsumers(rows => rows.filter(c => c.id !== id));
        }
    }

    function updateConsumer(updated) {
        setConsumers(rows => rows.map(c => c.id === updated.id ? updated : c));
    }

    const query = search.trim().toLowerCase();
    const filteredConsumers = consumers.filter(c =>
        c.name.toLowerCase().includes(query) || c.id.toLowerCase().includes(query)
    );
    const totalUnits = consumers.reduce((sum, c) => sum + c.units, 0);
    const highConsumers = consumers.filter(c => c.units > 300);
    const totalBilling = consumers.reduce(
        (sum, c) => sum + c.units * c.rate * 1.05 + 150, 0
    );

    const metrics = [
        ["Consumers", consumers.length, Users],
        ["Consumption", totalUnits.toLocaleString("en-IN") + " kWh", Zap],
        ["Total billing", currency.format(totalBilling), IndianRupee],
        ["Above 300 kWh", highConsumers.length, TriangleAlert]
    ];

    const chart = consumers.length
        ? <ConsumptionChart consumers={consumers} />
        : <p className="panel">Add a consumer to see the chart.</p>;

    return (
        <div className="app-shell">
            <Sidebar activePage={activePage} setActivePage={navigate} />
            <main className="workspace">
                <header className="page-header">
                    <div>
                        <small>WattWise / Energy management</small>
                        <h1>{activePage}</h1>
                    </div>
                    <span className="demo">Demo data</span>
                </header>

                {storageWarning && (
                    <p role="alert" className="warning">
                        Browser storage is unavailable or contains unreadable data.
                        Recent changes may be lost on refresh.
                    </p>
                )}

                {activePage === "Dashboard" && (
                    <>
                        <div className="summary">
                            {metrics.map(([title, value, Icon]) => (
                                <article key={title} className="summary-card">
                                    <div><span>{title}</span><Icon size={19} /></div>
                                    <strong>{value}</strong>
                                </article>
                            ))}
                        </div>
                        {chart}
                        <section className="panel">
                            <div className="row">
                                <h2>High consumption</h2>
                                <button className="link" onClick={() => navigate("Consumers")}>
                                    All consumers <ArrowRight size={16} />
                                </button>
                            </div>
                            {highConsumers.length === 0 && <p>No readings above 300 kWh.</p>}
                            {highConsumers.map(c => (
                                <button key={c.id} className="reading" onClick={() => {
                                    navigate("Consumers");
                                    setSearch(c.id);
                                }}>
                                    <span>{c.name} · {c.id}</span>
                                    <b>{c.units} kWh</b>
                                </button>
                            ))}
                        </section>
                    </>
                )}

                {activePage === "Analytics" && (
                    <>
                        <MonthlyReport />
                        <p>Monthly readings come from a fixed sample file. The comparison below uses your current consumer records.</p>
                        {chart}
                    </>
                )}

                {activePage === "Consumers" && (
                    <>
                        <AddConsumer consumers={consumers} setConsumers={setConsumers} />
                        <div className="row directory">
                            <h2>Consumer overview ({filteredConsumers.length})</h2>
                            <input type="search" aria-label="Search by name or ID"
                                placeholder="Search by name or ID" value={search}
                                onChange={e => setSearch(e.target.value)} />
                        </div>
                        <div className="consumer-grid">
                            {filteredConsumers.map(c => (
                                <ConsumerCard key={c.id} {...c}
                                    onDelete={deleteConsumer} onUpdate={updateConsumer} />
                            ))}
                        </div>
                        {!filteredConsumers.length && <p>No consumers found. Try clearing the search.</p>}
                    </>
                )}

                {activePage === "Bill Calculator" && (
                    <section className="panel calculator-page">
                        <p>Enter consumption in kWh first, then the rate in ₹ per kWh. Estimates include 5% tax on energy charges and a ₹150 fixed fee.</p>
                        <BillCalculator />
                    </section>
                )}

                {activePage === "About" && (
                    <section className="panel about">
                        <h2>WattWise</h2>
                        <p>This React demo compares energy use, estimates bills and flags readings above 300 kWh.</p>
                        <h3>How billing works</h3>
                        <p>For 350 kWh at ₹12 per kWh, energy costs ₹4,200. Adding ₹210 tax and ₹150 fixed charges brings the estimate to ₹4,560.</p>
                        <h3>Data and privacy</h3>
                        <p>Use sample records only. Changes stay in this browser at this address. The monthly chart fetches simulated JSON readings. No live meters are connected.</p>
                        <p>Built with React, Vite, Recharts and Lucide.</p>
                    </section>
                )}
            </main>
        </div>
    );
}
