import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

export default function CountDisplay() {
  // 아래 방식으로 store 값을 가져올 수 있다.
  // 내부적으로 state 지원하며 해당 타입은 RootState다. (store 파일에 관련 타입 존재)
  //  - 라이브러리 자체에 하나 있고, 그외 직접 우리가 만든 파일에도 존재
  const count = useSelector((state: RootState) => state.counter.count);

  return (
    <>
      <h1>Count: {count}</h1>
    </>
  );
}
