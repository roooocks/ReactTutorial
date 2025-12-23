import { useActionState } from "react";

const UseActionState = () => {
  // formData 넣는 순간 타입 추론을 못한다.
  const [count, formAction, isPending] = useActionState(
    async (count: number, formData: FormData) => {
      // resolve, reject => 성공 시, 실패 시
      await new Promise(resolve => setTimeout(resolve, 1000));
      const amount = Number(formData.get('amount'));
      return count + amount;
    }, 0);

  return (
    <>
      <form>
        <h1>Count: {count}</h1>
        {/* 이런 요소에 대한 값을 가져와서 활용하려고 formData를 사용한다. */}
        <input type="number" name="amount" />
        {/* isPending은 이런식으로 작업 중일때 뭔가를 막거나 할 때 쓰면 좋다. */}
        {/* 버튼에다 formAction={formAction}을 해도 form 태그의 form={formAction}과 동일한 효과를 얻을 수 있다. */}
        <button type="submit" disabled={isPending} formAction={formAction}>
          증가
        </button>
        {isPending && <p>제출중...</p>}
      </form>
    </>
  );
};

export default UseActionState;