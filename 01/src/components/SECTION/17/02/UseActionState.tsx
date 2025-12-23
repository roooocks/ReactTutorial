import { useActionState } from "react";

const UseActionState = () => {
  // form action을 가로채서 여기서 뭔가를 하고 서버에 보내는 행동을 할 수 있게 된다.
  // const [count, formAction, isPending] = useActionState((count) => {
  //   console.log("작동!");

  //   // form 액션 발생 시 작동
  //   return count + 1;
  // }, 0);

  // 비동기도 지원
  // isPending의 역할이 여기서 나온다. 함수 기능이 끝나기 전까지 true가 된다.
  const [count, formAction, isPending] = useActionState(async (count) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return count + 1;
  }, 0);

  return (
    <>
      <form action={formAction}>
        <h1>Count: {count}</h1>
        <button type="submit">
          증가
        </button>
        {isPending && <p>제출중...</p>}
      </form>
    </>
  );
};

export default UseActionState;