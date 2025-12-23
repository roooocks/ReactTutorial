import { useState } from "react";

const Counter = () => {
  // 상태 설정
  const [number, setNumber] = useState(0);

  // 이벤트 설정
  const handleIncrement = () => {
    setNumber((number) => number + 1);
  };
  const handleDecrement = () => {
    setNumber((number) => number - 1);
  };
  const handleReset = () => {
    setNumber(0);
  };

  return (
    <>
      <p>카운트: {number}</p>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
    </>
  );
};

export default Counter;