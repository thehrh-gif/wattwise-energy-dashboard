import { useState } from "react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function ConsumptionChart({ consumers }) {

    const [metric, setMetric] = useState("units");

    const chartData = consumers.map(consumer => ({
        ...consumer,
        charges: consumer.units * consumer.rate
    }));

    return (
        <div className="chart-container">

            <div className="chart-header">

                <h2>Energy Analytics</h2>

                <select
                    value={metric}
                    onChange={(e) => setMetric(e.target.value)}
                >
                    <option value="units">
                        Energy Consumption (kWh)
                    </option>

                    <option value="charges">
                        Energy Charges (₹)
                    </option>
                </select>

            </div>

            <ResponsiveContainer width="100%" height={320}>

                <BarChart data={chartData}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="name"
                        interval={0}
                        angle={-30}
                        textAnchor="end"
                        height={80}
                        tick={{ fontSize: 12 }}
                    />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey={metric}
                        name={
                            metric === "units"
                                ? "Consumption (kWh)"
                                : "Energy Charges (₹)"
                        }
                        fill={
                            metric === "units"
                                ? "#0f766e"
                                : "#2563eb"
                        }
                        radius={[8, 8, 0, 0]}
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>
    );
}

export default ConsumptionChart;