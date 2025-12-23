import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const PostError = () => {
  // 만들어둔 에러 컴포넌트 활용을 위한 훅이다.
  // 실제 에러가 발생 시 에러 객체가 담기게 되는 훅
  const error = useRouteError();

  // isRoute... 가 타입 검증 해줘서 data.message 그냥 사용 가능
  // Route 관련 에러만 잡는다.
  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>{error.status}</h1>
        <h1>{error.data.message}</h1>
      </div>
    );
  }

  // Error 전부 잡아준다.
  if (error instanceof Error) {
    return (
      <div>
        <h1>알 수 없는 에러</h1>
        <h1>{error.message}</h1>
      </div>
    );
  }

  return (
    <>
      <h1>에러 발생!</h1>
    </>
  );
};

export default PostError;