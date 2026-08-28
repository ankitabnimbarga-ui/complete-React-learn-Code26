import React, { useState, useCallback } from "react";



const Child = React.memo(({ onClick }) => {

  console.log("Child rendered");



  return <button onClick={onClick}>Click Child</button>;

});



function App() {

  const [count, setCount] = useState(0);



  const handleClick = useCallback(() => {

    console.log("Hello from Child");

  }, []);



  return (

    <div>

      <h2>Count: {count}</h2>



      <button onClick={() => setCount(count + 1)}>

        Increase

      </button>



      <Child onClick={handleClick} />

    </div>

  );

}



export default App;