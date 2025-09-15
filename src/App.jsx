// import React from "react";
// import "./App.css";
// import CounterComponent from "./components/CounterComponent";
// export default function App() {
//   let a = 10;
//   let b = 15;
//   console.log("a: ", a);
//   console.log("b: ", b);
//   // swap a and b without using third variable
//   // a = a + b;
//   // b = a - b;
//   // a = a - b;
//   // swap a and b without using third variable XOR
//   a = a ^ b;
//   b = a ^ b;
//   a = a ^ b;
//   console.log("a: ", a);
//   console.log("b: ", b);
//   return (
//     <>
//       <h1>Counter App</h1>
//       <CounterComponent />
//     </>
//   );
// }

import React, { useReducer, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), text: action.payload }];
    case "remove":
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
};

export default function TodoApp() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState("");

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button
        onClick={() => {
          dispatch({ type: "add", payload: text });
          setText("");
        }}
      >
        Add Todo
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button
              onClick={() => dispatch({ type: "remove", payload: todo.id })}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
