import { useCounterAction } from "./context/Counter/useCounter";

export default function CountButton() {
  const countDispatch = useCounterAction();

  return (
    <>
      <button onClick={() => countDispatch({ type: "DECREMENT" })}>감소</button>
      <button onClick={() => countDispatch({ type: "RESET" })}>리셋</button>
      <button onClick={() => countDispatch({ type: "INCREMENT" })}> 증가</button>
    </>
  );
}
