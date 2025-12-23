import { useReducer } from "react";
import CountButton from "./CountButton";
import CountDisplay from "./CountDisplay";
import counterReducer from "./reducer/CounterRedcuer";

// useState에서는 캡슐화가 필요하다.
// 하지만 useReducer은 상태값을 통해 기능이 작동하기 때문에 캡슐화가 필요가 없어진다!
const Count = () => {
  // 상태
  const [count, countDispatch] = useReducer(counterReducer, 0);

  return (
    <>
      <CountDisplay count={count} />
      <CountButton countDispatch={countDispatch} />
    </>
  );
};

export default Count;