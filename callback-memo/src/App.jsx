// import React, { useState } from "react";
// import { useCallback } from "react";
// function App() {

//   const [count, setCount] = useState(0);

//   const showMessage = useCallback(() => {
//     console.log("Hello React", count);
//   }, [count]);

//   return (
//     <div>
//       <h1>{count}</h1>

//       <button onClick={() => setCount(count + 1)}>
//         Increase
//       </button>

//       <button onClick={showMessage}>
//         Show Message
//       </button>
//     </div>
//   );
// }

// export default App;





import React, { useState } from "react";
import { useMemo } from "react";
function App() {

  const [count, setCount] = useState(0);

  const marks = [70, 80, 90, 60, 85];

  const total = useMemo(() => {
    console.log("Calculating...");
    return marks.reduce((sum, mark) => {
      return sum + mark;
    }, 0);

  }, []);

  return (
    <div>
      <h1>Count: {count}</h1>

      <h2>Total Marks: {total}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default App;