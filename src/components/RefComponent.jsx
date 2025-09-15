import React from "react";
import { useRef, useState } from "react";

export default function Ref() {
  const [text, setText] = useState("UseRef Example");
  const textRef = useRef(null);
  const refInput = useRef(null);
  const handleFocus = () => {
    refInput.current.focus();
  };
  //   const changeText = () => {
  //     textRef.current.textContent = "useRef is used";
  //   };
  const toggleText = () => {
    if (textRef.current.textContent === "UseRef Example") {
      textRef.current.textContent = "useRef is used";
    } else {
      textRef.current.textContent = "UseRef Example";
    }
  };
  return (
    <div className="flex flex-col items-center mt-10 ">
      <h2 ref={textRef} className="text-white text-2xl mb-4">
        {text}
      </h2>
      <input
        ref={refInput}
        type="text"
        placeholder="Type here..."
        className="border px-2 py-1"
      />
      <button
        onClick={handleFocus}
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Focus Input
      </button>
      <button
        onClick={toggleText}
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Change text
      </button>
    </div>
  );
}
// import React from "react";

// // HOC
// const withMessage = (WrappedComponent) => {
//   return function Enhanced(props) {
//     return (
//       <div>
//         <p>This is added by HOC</p>
//         <WrappedComponent {...props} />
//       </div>
//     );
//   };
// };

// // Normal Component
// const Hello = ({ name }) => <h1>Hello, {name}</h1>;

// // HOC usage
// const EnhancedHello = withMessage(Hello);

// export default function Ref() {
//   return <EnhancedHello name="Usama" />;
// }
