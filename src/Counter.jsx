import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Counter Application</h2>

            <h3>Count: {count}</h3>

            <button onClick={() => setCount(count + 10)}>
                Increase
            </button>

            <button onClick={() => setCount(prev =>Math.max(0,prev-10))}>
                Decrease
            </button>

    
            <button onClick={() => setCount(0)}>
                Reset
            </button>
            <p>
                {count > 100 ? "High Consumption" : "Normal Consumption"}
            </p>
        </div>
    );
}

export default Counter;