import React, { useState, useEffect, useRef } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  const stopCounter = () => {
    clearInterval(intervalRef.current);
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={stopCounter}>Stop</button>
    </div>
  );
}

export default Counter;