import { Suspense } from "react";
import { axiosInstance } from "./api/axios";
import Posts from "./components/Posts";

// 상태 업데이트를 할 필요가 없으므로 컴포넌트 밖에 작성
// useState가 없어서 괜찮은 코드. useState 있으면 상태 업데이트때마다 호출되니 그땐 useMemo나 TanStack 라이브러리의 useQuery 사용하기
const FetchPosts = async () => {
  const { data } = await axiosInstance.get('/posts');
  return data; // promise 객체
};

// 원래라면 async 붙여서 위의 fetchposts를 써야 할 것이다.
// 하지만 아직까진 컴포넌트에 async를 붙여서 사용할 수 없다.
// 근데 use + suspense를 쓰면 이런 문제를 회피할 수 있게 된다!
const UseSuspense = () => {
  return (
    <>
      {/* 함수를 전달하는게 아니다! 함수에서 반환하는 객체를 전달해야 한다. */}
      {/* 때문에 함수를 즉각적으로 호출 시켜야 한다. */}
      <Suspense fallback={<p>Loading...</p>}>
        <Posts promise={FetchPosts()} />
      </Suspense>
    </>
  );
};

export default UseSuspense;