import { useContext } from "react";
import { CountContext, CountContextAction } from "./CounterContext";

export const useCounter = () => {
  const context = useContext(CountContext);

  if (!context) {
    throw new Error("useConter는 CounterProvider 안에서만 사용 가능합니다.");
  }

  return context;
};

export const useCounterAction = () => {
  const context = useContext(CountContextAction);

  if (!context) {
    throw new Error("useCounterAction은 CounterProvider 안에서만 사용 가능합니다.");
  }

  return context;
};