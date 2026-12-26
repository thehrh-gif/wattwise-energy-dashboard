import { useState, useEffect } from "react";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function MonthlyReport() {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        async function fetchEnergyData() {

            try {

                const response = await fetch(
                    "/energyData.json",
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch energy data");
                }

                const result = await response.json();

                if (!Array.isArray(result)) {
                    throw new Error("Invalid data format");
                }

                setData(result);

            } catch (err) {

                if (err.name !== "AbortError") {
                    setError(err.message);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchEnergyData();

        return () => controller.abort();

    }, []);

    if (loading) {
        return <p>Loading energy data...</p>;
    }

    if (error) {
        return <p style={{ color: "red" }}>{error}</p>;
    }

    if (data.length === 0) {
        return <p>No energy data available.</p>;
    }

    const totalConsumption = data.reduce(
        (sum, item) => sum + item.consumption, 0
    );

    const averageConsumption =
        totalConsumption / data.length;

    const peakMonth = data.reduce(
        (highest, current) =>
            current.consumption > highest.consumption
                ? current
                : highest
    );

    return (
        <div className="monthly-report">

            <h2>Monthly Energy Consumption</h2>

            <p>Annual overview • Simulated readings</p>

            <ResponsiveContainer width="100%" height={300}>

                <AreaChart data={data}>

                    <defs>
                        <linearGradient
                            id="energyGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="5%"
                                stopColor="#0f766e"
                                stopOpacity={0.5}
                            />

                            <stop
                                offset="95%"
                                stopColor="#0f766e"
                                stopOpacity={0.03}
                            />
                        </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="month"
                        tickFormatter={(month) => month.slice(0, 3)}
                    />

                    <YAxis />

                    <Tooltip />

                    <Area
                        type="monotone"
                        dataKey="consumption"
                        name="Consumption (kWh)"
                        stroke="#0f766e"
                        strokeWidth={3}
                        fill="url(#energyGradient)"
                    />

                </AreaChart>

            </ResponsiveContainer>

            <div className="monthly-stats">

                <div>
                    <p>Annual Consumption</p>
                    <h3>
                        {totalConsumption.toLocaleString("en-IN")} kWh
                    </h3>
                </div>

                <div>
                    <p>Monthly Average</p>
                    <h3>
                        {averageConsumption.toFixed(2)} kWh
                    </h3>
                </div>

                <div>
                    <p>Peak Consumption Month</p>
                    <h3>{peakMonth.month}</h3>
                </div>

            </div>

        </div>
    );
}

export default MonthlyReport;