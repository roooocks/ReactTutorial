import { useContext } from "react";
import { CountContext } from "../../../../App";

export default function CountDisplay() {
  const { count } = useContext(CountContext)!;

  return (
    <>
      <h1>Count: {count}</h1>
    </>
  );
}
