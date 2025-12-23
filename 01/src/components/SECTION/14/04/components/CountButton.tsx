import { useDispatch } from "react-redux";
import { decrement, increment, reset } from "../store/features/counter/counterSlice";

export default function CountButton() {
  // useDispatch만 가져오면 된다.
  // 나머지는 store 파일에서 타입에 따라 구분해 줄 것이다.
  const dispatch = useDispatch();

  // 2019년도 출판 책을 좀 진행했으니 기억할 것이다.
  // 실제로는 리듀서쪽 파일에 action과 type 부분을 전부 설정했었다.
  // 툴킷의 경우 이걸 store 파일에서 알아서 관리해주니 엄청나게 편한 부분
  /// 1번 방법: 직접 넣기
  // return (
  //   <>
  //     <button onClick={() => dispatch({ type: 'counterSlice/decrement' })}>감소</button>
  //     <button onClick={() => dispatch({ type: 'counterSlice/reset' })}>리셋</button>
  //     <button onClick={() => dispatch({ type: 'counterSlice/increment' })}>증가</button>
  //   </>
  // );

  /// 2번 방법: 함수 호출로 넣기
  // 파라미터 추가하려면 counterSlice로 가서 action 추가하기
  return (
    <>
      <button onClick={() => dispatch(decrement())}>감소</button>
      <button onClick={() => dispatch(reset())}>리셋</button>
      <button onClick={() => dispatch(increment(15))}>증가</button>
    </>
  );
}
