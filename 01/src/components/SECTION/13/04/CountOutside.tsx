import { useCounter } from "./context/Counter/useCounter";

export default function CountOutside() {
  const { count } = useCounter();

  return (
    <>
      <h1>CountOutside: {count}</h1>
    </>
  );
}
