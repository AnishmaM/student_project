import React, { useState, useEffect } from "react";
function Counter1() {
  const [count, setCount] = useState(0);

  // useEffect to log a message whenever the count changes
  useEffect(() => {
    console.log(`Count has changed to: ${count}`);
  }, [count]); // Dependency array

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
export default Counter1;
