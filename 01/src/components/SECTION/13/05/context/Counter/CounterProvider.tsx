import { useReducer } from "react";
import { CountContext, CountContextAction } from "./CounterContext";
import { counterReducer } from "../../reducer/counterReducer";

const CounterProvider = ({ children }: {
  children: React.ReactNode;
}) => {
  // reducer를 사용함으로 써 불필요한 함수 재생성 및 리렌더링 발생 X
  //  - reducer 파일은 아예 다른 곳에 있어서 그럼
  // 특히나 useMemo를 사용하지 않아도 되고, 기능이 한 파일에 몰아져 있어서 관리가 편해지는 부분도 있다.
  const [count, countDispatch] = useReducer(counterReducer, 0);

  return (
    <>
      {/* value={{countDispatch}} << 객체 리터럴 방식이라 객체 새로 생성된 다음 전달함 */}
      {/* 근데 리렌더링 조건 중에 "props가 변경 시"라는 조건에 부합해서 리렌더링이 발생하는거다;; */}
      {/* <CountContextAction value={countDispatch}>
        <CountContext value={{ count }}>
          {children}
        </CountContext>
      </CountContextAction> */}
      <CountContextAction.Provider value={countDispatch}>
        <CountContext.Provider value={{ count }}>
          {children}
        </CountContext.Provider>
      </CountContextAction.Provider>

      {/* <*.Provider>, <*.Cousumer>에 관하여 */}
      {/* 1. Provider이 실제로 Context의 값을 설정 및 하위 트리 전달을 하는 유일한 메커니즘 */}
      {/* 2. Provider은 createContext로 Context생성 시 자동으로 그 안에 Provider 속성이 생성 */}
      {/*   - 때문에 값을 설정할 때 <.Provider value={...}> 를 사용한다. */}
      {/* 3. Custom Provider는 2번을 이용한 방식이다. 사용 조건은 아래 2가지로 나뉜다. */}
      {/*   - TypeScript or ES6 모듈 시스템이 객체를 컴포넌트로 인식하도록 설정 */}
      {/*   - Context 객체 자체가 JSX에서 컴포넌트처럼 사용될 때 .Provider로 해석되는 특성 활용(이건 보통 인식 안된다. 인식되면 이건 컴포넌트처럼 작동하도록 설정된 환경이거나 그런 라이브러리가 있을 수 있다. 아니면 추상화 계층 때문이라거나...) */}
      {/*   - 권장 방식이 아니다. 알고만 있자. */}
      {/* 4. Consumer는 이제 레거시 방식이다. 이를 대체하는게 useContext라는 걸 알아두자. */}
      {/* 5. CounterContext.ts 에 굴러가는 방식을 넣었으니 읽어두자 */}
    </>
  );
};

export default CounterProvider;