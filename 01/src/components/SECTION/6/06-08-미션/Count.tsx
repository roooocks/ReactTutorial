import { useState } from "react";
import CountButton from "./CountButton";
import CountDisplay from "./CountDisplay";

const Count = () => {
  // 상태
  const [count, setCount] = useState(0);

  // 이벤트 함수
  const handleIncrement = () => {
    // 이 방식이 함수형 업데이트다! 잊지말자!!
    setCount(count => count + 1);
  }

  const handleDecrement = () => {
    setCount(count => count - 1);
  }

  const handleReset = () => {
    setCount(0);
  }

  return (
    <>
      <CountDisplay count={count} />
      <CountButton
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handleReset={handleReset}
      />
    </>
  );
};

export default Count;