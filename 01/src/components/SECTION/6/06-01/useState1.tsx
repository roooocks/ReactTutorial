import { useState } from "react";

// App 컴포넌트에서 사용하기
const useState1 = () => {
  const [state, setState] = useState<number>(0);

  const handleSetToTen = () => {
    setState(10);
  }

  // 버튼을 누르면 리렌더링을 통해 화면을 렌더링시킨다.
  // 즉, 변경된 사항이 즉시 반영된다.
  return (
    <>
      <h1>state: {state}</h1>
      <button onClick={handleSetToTen}>Set To 10</button>
    </>
  );
};

export default useState1;