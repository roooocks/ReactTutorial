import { useContext } from "react";
import { CountContext } from "../../../../App";

export default function CountOutside() {
  const { count } = useContext(CountContext)!;

  return (
    <>
      <h1>CountOutside: {count}</h1>
    </>
  );
}
