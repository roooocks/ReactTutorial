import CountGroup from "./CountGroup";

// import { createContext, useState } from "react";
// import Count from "./components/SECTION/13/02/Count"
// import CountOutside from "./components/SECTION/13/02/CountOutside";

// type CountContextType = {
//   count: number;
//   increment: () => void;
//   decrement: () => void;
//   reset: () => void;
// };

// export const CountContext = createContext<CountContextType | null>(null);

// const App = () => {
//   const [count, setCount] = useState(0);

//   const increment = () => {
//     setCount(count => count + 1);
//   };

//   const decrement = () => {
//     setCount(count => count - 1);
//   };

//   const reset = () => {
//     setCount(0);
//   };

//   return (
//     <>
//       {/* 데이터 공유 범위 설정 */}
//       <CountContext value={{ count, increment, decrement, reset }}>
//         <Count />
//         <CountOutside />
//       </CountContext>
//     </>
//   );
// };

// export default App;

export default function Count() {
  return (
    <>
      <CountGroup />
    </>
  );
}
