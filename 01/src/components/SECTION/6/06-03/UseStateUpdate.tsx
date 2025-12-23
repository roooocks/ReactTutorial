import { useState } from "react";

const UseStateUpdate = () => {
  const [count, setCount] = useState(0);

  // 직접 업데이트 방식
  // 의외로 상태값이 여러번 바뀌어도 한번만 처리한다.
  // 이는 클로저와 밴치 업데이트를 알아야 한다.
  //  밴치 => 성능 최적화를 위해 한번의 리렌더링에서 모든 변경 사항을 모아서 처리
  //  클로저 => setCount가 기본적으로 비동기
  // const handleIncrement = () => {
  //   setCount(count + 1);
  //   setCount(count + 2);
  //   setCount(count + 3); // 이게 처리됨
  // }

  // 위 방식을 함수형 업뎃으로 바꾸면 클로저에 영향을 안받음
  // 늘 최신 값을 파라미터에서 가져오는거다.
  const handleIncrement = () => {
    setCount((count) => count + 1);
    setCount((count) => count + 2);
    setCount((count) => count + 3);
  }

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={handleIncrement}>increment</button>
    </>
  );
};

export default UseStateUpdate;