import CountGroup from "./CountGroup";

// import { useState } from "react";
// import Count from "./components/SECTION/13/01/Count"
// import CountOutside from "./components/SECTION/13/01/CountOutside";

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
//       {/* 이거 문제가 사용하지 않는 컴포넌트들도 일단 한번은 넘겨줘야 한다. */}
//       {/* 이를 props drilling이라고 한다. */}
//       {/* 이 해결 방법을 React에서는 ContextAPI, Redux, Zustand를 해결한다. */}
//       {/* 주로 전역 상태 관리라는 용어를 사용한다. */}
//       <Count
//         count={count}
//         increment={increment}
//         decrement={decrement}
//         reset={reset}
//       />
//       <CountOutside count={count} />
//     </>
//   );
// };

// export default App;

export default function Count({
  count,
  increment,
  decrement,
  reset
}: {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}) {
  return (
    <>
      <CountGroup
        count={count}
        increment={increment}
        decrement={decrement}
        reset={reset}
      />
    </>
  );
}
