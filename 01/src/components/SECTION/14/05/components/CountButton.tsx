import { useDispatch } from "react-redux";
import { decrement, incrementAsync, reset } from "../store/features/counter/counterSlice";
import type { AppDispatch } from "../store/store";

export default function CountButton() {
  // thunk 방식 사용 시 extraReducers를 사용하게 된다.
  // 이거의 문제는 타입 인식을 못한다는건데, 이때 사용하는게 store.ts의 AppDispatch다.
  // 물론 일반 reducers 쪽도 사용 가능하다!
  const dispatch = useDispatch<AppDispatch>();

  return (
    <>
      <button onClick={() => dispatch(decrement())}>감소</button>
      <button onClick={() => dispatch(reset())}>리셋</button>
      <button onClick={() => dispatch(incrementAsync(15))}>증가</button>
    </>
  );
}
