import React, { useState, useEffect } from 'react';
function LifecycleExample() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("componentDidMount: Component has been mounted to the DOM");

    return () => {
      console.log("componentWillUnmount: Component is about to be removed");
    };
  }, []);

  useEffect(() => {
    console.log("componentDidUpdate: Component was re-rendered due to count change");
  }, [count]);

  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  
};

  console.log("Render: Rendering the component");
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={handleIncrement}>Increment</button>
    </div>
  );
}

export default LifecycleExample;
