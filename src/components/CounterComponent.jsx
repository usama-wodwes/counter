import React from "react";
import { useEffect } from "react";
import RefComponent from "./RefComponent";

export default function CounterComponent() {
  const [count, setCount] = React.useState(0);
  const [running, setRunning] = React.useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 500);
    return () => clearInterval(timer);
  }, [running]);

  const handleChange = (e) => {
    const value = Number(e.target.value);
    if (value >= 0) {
      setCount(value);
    }
  };
  const increment = (e) => {
    setCount((prev) => prev + 1);
  };
  const decrement = (e) => {
    setCount((prev) => (prev - 1 < 0 ? 0 : prev - 1));
  };
  return (
    <div className="">
      <div className="w-full h-screen flex flex-col justify-center items-center bg-slate-800 text-white">
        <h1 className="text-white text-2xl mb-4">Counter</h1>

        <div className="flex justify-between items-center gap-4">
          <button
            onClick={() => setRunning(!running)}
            className="px-4 py-2 bg-red-500 rounded"
          >
            {running ? "Pause" : "Start"}
          </button>

          <button onClick={decrement} className="px-4 py-2 bg-red-500 rounded">
            1-
          </button>

          <input
            type="number"
            value={count}
            className="w-20 text-center text-white border border-white py-2  rounded "
            onChange={handleChange}
            min="0"
          />

          <button
            onClick={increment}
            className="px-4 py-2 bg-green-500 rounded"
          >
            1+
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 bg-red-500 rounded"
          >
            Reset
          </button>
        </div>
        <RefComponent />
      </div>
    </div>
  );
}
