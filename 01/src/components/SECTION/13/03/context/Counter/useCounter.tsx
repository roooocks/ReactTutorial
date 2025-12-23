import { useContext } from "react";
import { CountContext } from "./CounterContext";

const useCounter = () => {
  const context = useContext(CountContext);

  if (!context) {
    throw new Error("useConter는 CounterProvider 안에서만 사용 가능합니다.");
  }

  return context;
};

export default useCounter;