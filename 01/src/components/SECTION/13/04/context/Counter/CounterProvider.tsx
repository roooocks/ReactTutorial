import { useMemo, useState } from "react";
import { CountContext, CountContextAction } from "./CounterContext";

const CounterProvider = ({ children }: {
  children: React.ReactNode;
}) => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count => count + 1);
  };

  const decrement = () => {
    setCount(count => count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  const momization = useMemo(() => ({ increment, decrement, reset }), []);

  return (
    <>
      <CountContextAction value={momization}>
        <CountContext value={{ count }}>
          {children}
        </CountContext>
      </CountContextAction>
    </>
  );
};

export default CounterProvider;