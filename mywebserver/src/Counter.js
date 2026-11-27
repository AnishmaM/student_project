import React, { useState } from 'react';
function Counter() {
  // Declare a state variable "count" with initial value 0
  const [count, setCount] = useState(0);

  // Function to update the state
  const increment = () => setCount(count + 1);
 return (
    <div>
      <p>Current Count: {count}</p> 
      <button onClick={increment}>Increase</button>
    </div>
  );
}
export default Counter;
