// import React, { useEffect, useState } from "react";
// import Greeting from "./Greeting";

// export default function App() {

//   let defaultName = "Aishwarya";

//   let [name, setName] = useState("Sanjana");
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     setTimeout(() => {
//       setCount(count + 1);
//     }, 1000);
//   }, [count]);

//   const update = () => {
//     setName("Chandan");
//   };

//   const Inc = () => {
//     setCount(count + 1);
//   };

//   const Dec = () => {
//     setCount(count - 1);
//   };

//   const Zero = () => {
//     setCount(0);
//   };

//   return (
//     <div>
//       <h1>Welcome to {name}</h1>

//       <button onClick={update}>Change Name</button>

//       <h1>The Count value is {count}</h1>

//       <br />

//       <button onClick={Inc}>
//         Count is {count} - Increment
//       </button>

//       <button onClick={Dec}>
//         Decrement
//       </button>

//       <button onClick={Zero}>
//         Reset
//       </button>
//     </div>
//   );
// }

import React, { useState, useMemo } from 'react';



function ProductSearch() {

  const [query, setQuery] = useState('');

  const [count, setCount] = useState(0); // Unrelated state



  const products = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];



  // Heavy calculation runs ONLY when `query` changes

  const filteredProducts = useMemo(() => {

    console.log('Filtering products...');

    return products.filter(item => 

      item.toLowerCase().includes(query.toLowerCase())

    );

  }, [query]);



  return (

    <div>

      <input 

        type="text" 

        value={query} 

        onChange={(e) => setQuery(e.target.value)} 

        placeholder="Search..."

      />



      {/* Unrelated button click triggers a re-render */}

      <button onClick={() => setCount(count + 1)}>

        Re-render Count: {count}

      </button>



      <ul>

        {filteredProducts.map((product) => (

          <li key={product}>{product}</li>

        ))}

      </ul>

    </div>

  );

}



export default ProductSearch;


// import { useState, useRef } from 'react';

// export default function App() {
//   const num1 = useRef(0);
//   const [num2, setNum2] = useState(0);

//   return (
//     <div>

//       <button onClick={() => { num1.current += 1 }}>
//         {"useRef " + num1.current.toString()}
//       </button>

//       <button onClick={() => setNum2(num2 + 1)}>
//         {"useState " + num2}
//       </button>

//     </div> 
//   );
// };