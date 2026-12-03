import { useReducer } from 'react';

function reducer(state, action) {
  if (action.type === 'incremented_age') {
    return {
      age: state.age + 1
    };
  }
  if (action.type == "dec") {
    return { age: state.age - 1 }
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { age: 1 });

  return (
    <>
      <button onClick={() => {
        dispatch({ type: 'incremented_age' })
      }}>
        Increment age
      </button>
      <button onClick={() => {
        dispatch({ type: 'dec' })
      }}>
        dec age
      </button>
      <p>Hello! You are {state.age}.</p>
    </>
  );
}
