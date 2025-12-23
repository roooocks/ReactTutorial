import React, { Suspense, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
// 정적 방식
// import ChildA from "./components/ChildA";
// import ChildB from "./components/ChildB";

// 비동기적(React.lazy, lazy) 방식
// 이걸 사용하면 화면에 나와야 할 때 로딩을 시작한다.
const ChildA = React.lazy(() => import("./components/ChildA"));
const ChildB = React.lazy(() => import("./components/ChildB"));

function Fallback({
  error,
  resetErrorBoundary
}: {
  error: Error;
  resetErrorBoundary: () => void;
}) {
  // resetErrorBoundary는 말 그대로 재시도의 느낌이다. 리렌더링한다고 보면 된다.
  // 사용방법도 간단하게 호출하면 된다!

  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre style={{ color: "red" }}>{error.message}</pre>

      {/* 리렌더링 하는거라 될때까지 하게 된다. */}
      <button onClick={resetErrorBoundary}>
        재시도
      </button>
    </div>
  );
}

// 기본적으로 리액트는 시작에 필요한 모든 자바스크립트 코드를 한번에 로딩한다.
// **이때 당장 화면에 나오지 않을 컴포넌트도 임포트가 되어있으면 로딩을 해버린다.
const Lazy = () => {
  const [isShow, setIsShow] = useState(false);

  // 아래 코드가 예시이다.
  // JSX에 포함되어 있고 정적인 import로 로드되기 때문에 화면에 안보여도 번들에 다운을 받아오게 된다.
  return (
    <>
      {/* 이렇게 버튼을 누르면 그때 컴포넌트가 화면에 나와야하니 로딩을 시작하게 된다. */}
      {/* 초기의 앱 로딩 성능을 크게 향상 시킬 수 있어서 좋다. */}
      <button onClick={() => setIsShow(isShow => !isShow)}>
        토글
      </button>

      {/* suspense 컴포넌트 */}
      {/* 비동기로 로딩 중일 때 보여줄 대체 컴포넌트 설정 가능 */}
      {/* 비동기에 전부 안해주면 결국 둘이 동시에 나올려 한다. */}
      {isShow &&
        <>
          <Suspense fallback={<h1>ChildA Loading...</h1>}>
            <ChildA />
          </Suspense>

          {/* 이러면 해당 부분만 에러를 필터하고 나머지는 전부 출력한다. */}
          {/* <ErrorBoundary fallback={<p>Something went wrong</p>}>
            <Suspense fallback={<h1>ChildB Loading...</h1>}>
              <ChildB />
            </Suspense>
          </ErrorBoundary> */}

          {/* fallbakcComponent 사용방법 */}
          <ErrorBoundary FallbackComponent={Fallback}>
            <Suspense fallback={<h1>ChildB Loading...</h1>}>
              <ChildB />
            </Suspense>
          </ErrorBoundary>
        </>
      }
    </>
  );
};

// 이런 방식은 다 좋은데 네트워크 속도 등의 문제로 로딩(다운로드)이 느려질 수 있다.
// 최초 로딩이 느려지면 그만큼 사용자도 불편함을 겪게 된다.
// 위의 방식도 A, B가 전부 로딩되어야 화면에 출력되는걸 확인할 수 있다.
// 리액트도 그걸 알아서인지 이런 비동기적 로딩으로 인한 컴포넌트 지연을 위해 해당 문제를 처리해주는 내장 컴포넌트가 존재한다. 그게 바로 suspense다.
export default Lazy;