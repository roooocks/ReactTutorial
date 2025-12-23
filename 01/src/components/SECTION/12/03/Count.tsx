import { useEffect, useState } from "react";

// App.tsx
// import { useState } from "react";
// import Count from "./components/Count";

// export default function App() {
//   const [isShow, setIsShow] = useState(false);
//   return (
//     <>
//       <button onClick={() => setIsShow((isShow) => !isShow)}>노출 변경</button>
//       {isShow && <Count />}
//     </>
//   );
// }

export default function Count() {
  const [count, setCount] = useState(0);

  // StrictMode가 있을 경우 2번 호출하게된다.
  // 마운트 될 때 호출
  useEffect(() => {
    console.log("count 컴포넌트");

    // 언마운트 될 때 호출
    return () => {
      console.log("count 컴포넌트 삭제");
    };
  }, []);

  // 특정 상태가 바뀔때만 호출
  useEffect(() => {
    console.log("count: " + count);
  }, [count])

  return (
    <>
      <h1>Count: {count} </h1>
      <button onClick={() => setCount((count) => count + 1)}>
        증가
      </button>
    </>
  );
}
