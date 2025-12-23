import { useEffect } from "react";
import CountGroup from "./CountGroup";
import { useCountStore } from "../store/countStore";

export default function Count() {
  useEffect(() => {
    // subscribeWithSelector 사용법
    // useXXXStore.subscribe(state, callback) 로 호출
    //  - state : 내가 감시할 상태
    //  - (callback 함수) : 감지가 될 경우 사용할 기능(최신 상태값 가져올 수 있음)
    //
    // 다 사용하면 메모리 해제 해줘야 한다.
    // return 할 때 subscribe로 생성한 함수 호출하기
    const unsubscribe = useCountStore.subscribe(
      (state) => state.count,
      (newCount) => {
        // 감지될 시 호출
        console.log('newCount: ' + newCount);
      }
    );

    return () => {
      unsubscribe(); // 메모리 해제
    }
  }, []);

  return (
    <>
      <CountGroup />
    </>
  );
}
