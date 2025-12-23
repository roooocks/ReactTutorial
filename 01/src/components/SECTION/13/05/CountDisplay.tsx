import { useCounter } from "./context/Counter/useCounter";

export default function CountDisplay() {
  const { count } = useCounter();

  return (
    <>
      <h1>Count: {count}</h1>
    </>
  );
}
