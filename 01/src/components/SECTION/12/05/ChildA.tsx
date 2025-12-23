import React from "react";
import ChildB from "./ChildB";

/// App.tsx
// import { useState } from "react";
// import ChildA from "./components/SECTION/12/05/ChildA"

// const App = () => {
//   console.log("App");

//   // 상태가 변경되면 리렌더링된다.
//   const [count, setCount] = useState(0);

//   return (
//     <>
//       <h1>count: {count}</h1>
//       <button onClick={() => setCount((count) => count + 1)}>증가</button>

//       {/* App(부모)가 리렌더링 되면 아래 자식들도 전부 리렌더링된다. */}
//       {/* 1. 여기 값이 0이면 첫 렌더링 이후로 값이 안바뀌니 자식의 메모제이션 작동 */}
//       {/* 2. count일 경우 버튼을 누르면 값이 바뀌니 props로 넘어오는 값도 바뀐다. 즉, 메모제이션 작동 x(a, b, c 전부 작동하게 되버린다.) */}
//       <ChildA count={count} />
//     </>
//   );
// };

// export default App;

// export default App;

// 메모리에 ChildA를 저장해둔다는 의미이다.
// 이러면 부모 컴포넌트가 바뀌어도 여기서 바뀔 값이 없다면 리렌더링을 하지 않게된다.
//  - 정확히는 이쪽 컴포넌트에 전달된 props나 데이터가 바뀐게 없어서
//  - 메모리에 있는 값을 그대로 가져와 사용한거다.
//  - props 데이터가 바뀐게 없다 했는데, 맞다! props가 고정값이면 메모제이션이 무시되지 않는다.
// 만약 ChildB에 React.memo를 사용했다면 ChildA까지는 리렌더링 되는걸 확인할 수 있다.
// export default React.memo(function ChildA({ count }: { count: number }) {
//   console.log("ChildA");
//   // const [count, setCount] = useState(0); // 1. 상태 변경되면 메모제이션 무시

//   return (
//     <>
//       <h1>ChildA Component: {count}</h1>
//       {/* <button onClick={() => setCount(count => count + 1)}>
//         증가
//       </button> */}
//       <ChildB />
//     </>
//   );
// })


// useCallback 관련
// const App = () => {
//   console.log("App");

//   // 상태가 변경되면 리렌더링된다.
//   const [count, setCount] = useState(0);

//   // 이러면 이제 값은 바뀌지만 Child 까지 렌더링이 가지 않는다.
//   // 메모리 참조값이 변하지 않기 때문이다.
//   const increment = useCallback(() => {
//     setCount(count => count + 1);
//   }, []);

//   return (
//     <>
//       <h1>count: {count}</h1>
//       <button onClick={() => setCount((count) => count + 1)}>증가</button>

//       {/* App(부모)가 리렌더링 되면 아래 자식들도 전부 리렌더링된다. */}
//       {/* 1. 여기 값이 0이면 첫 렌더링 이후로 값이 안바뀌니 자식의 메모제이션 작동 */}
//       {/* 2. count일 경우 버튼을 누르면 값이 바뀌니 props로 넘어오는 값도 바뀐다. 즉, 메모제이션 작동 x(a, b, c 전부 작동하게 되버린다.) */}
//       {/* <ChildA count={count} /> */}

//       <ChildA increment={increment} />
//     </>
//   );
// };

// export default App;

// 아래처럼 increment만 전달받는데도 메모제이션이 작동을 안한다.
// 이유는 상태값을 건드려서 그런것 같지만 의외로 App.tsx가 렌더링/리렌더링 될 때 함수도 다시 정의되기 때문이다.
// 다시 정의된다 => 참조 값이 달라진다. 라는 의미이기도 하다.
// 이럴 때 사용하는 방식이 바로 useCallbalck이다.
export default React.memo(function ChildA({ increment }: { increment: () => void; }) {
  console.log("ChildA");

  return (
    <>
      <h1>ChildA Component</h1>
      <ChildB />
    </>
  );
})
