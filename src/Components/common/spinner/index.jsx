// import React from "react";

// const Spinner = () => {
//   return (
//     <svg viewBox="25 25 50 50" className="w-12 animate-rotate4 origin-center">
//       <circle
//         cx="50"
//         cy="50"
//         r="20"
//         fill="none"
//         stroke="#E69E10"
//         strokeWidth="2"
//         strokeLinecap="round"
//         className="animate-dash4"
//       />
//     </svg>
//   );
// };

// export default Spinner;
import React from "react";

const Spinner = ({ className = "", stroke, ...props }) => {
  return (
    <svg
      viewBox="25 25 50 50"
      className={`w-12 animate-rotate4 origin-center ${className}`}
      {...props}
    >
      <circle
        cx="50"
        cy="50"
        r="20"
        fill="none"
        stroke={stroke ? stroke : "#E69E10"}
        strokeWidth="2"
        strokeLinecap="round"
        className="animate-dash4"
      />
    </svg>
  );
};

export default Spinner;
