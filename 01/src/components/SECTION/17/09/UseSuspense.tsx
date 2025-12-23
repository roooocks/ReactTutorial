import { Suspense } from "react";
import { axiosInstance } from "./api/axios";
import Posts from "./components/Posts";
import { ErrorBoundary } from "react-error-boundary";
import Error from "./components/Error";
import Loading from "./components/Loading";

const FetchPosts = async () => {
  // const { data } = await axiosInstance.get('/posts222');
  const { data } = await axiosInstance.get('/posts');
  return data; // promise 객체
};

// suspense는 결국 무조건 한번 그리게 된다.
// 이후 작업이 끝나면 이후 결과물을 그리게 하는 순서다.
// 때문에 중간에 이상한게 나오는 경우가 많다.
// 이를 해결하기 위해 별도의 컴포넌트로 쪼갠 후 Suspense가 그걸 사용하게 해준다.
// 이후 쪼갠 컴포넌트에 내용을 넣어주면 어느정도 해결된다.

const UseSuspense = () => {
  return (
    <>
      {/* 에러 처리해~~ */}
      {/* 3가지 타입이 있다. */}
      {/* 
        1. fallback = 즉각(폰트)
        2. FallbackRender = 함수 방식
        3. FallbackComponent = 컴포넌트 방식
      */}
      <ErrorBoundary FallbackComponent={Error}>
        <Suspense fallback={<Loading />}>
          <Posts promise={FetchPosts()} />
        </Suspense>
      </ErrorBoundary>
    </>
  );
};

export default UseSuspense;