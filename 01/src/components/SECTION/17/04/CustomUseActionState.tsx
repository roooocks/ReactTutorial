// import type React from "react";
import { useState } from "react";

const CustomUseActionState = () => {
  // React 18 방식
  /* const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const email = formData.get('email');
    const pw = formData.get('pw');

    // api
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    console.log(`Login Success: ${email}/${pw}`);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" autoComplete="off" /> <br />
        <input type="password" name="pw" /> <br />
        <button type="submit" disabled={isLoading}>로그인</button>
      </form>
    </>
  ); */

  {/* 액션 속성의 함수를 직접 할당하는 방식은 React 19부터 지원한다. */ }
  {/* 대신 현재 상태 값, isPending 기능은 직접 구현해야 한다. */ }
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (formData: FormData) => {
    const email = formData.get('email');
    const pw = formData.get('pw');

    // api
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    console.log(`Login Success: ${email}/${pw}`);
  };

  return (
    <>
      {/* action 발생 시 바로 FormData를 전송한다. */}
      {/* 때문에 handleSubmit의 e 파라미터(e: React.FormEvent<HTMLFormElement>) 대신 FormData를 받으면 된다. */}
      {/* 또한 전송 성공 시 입력했던 값들도 없어진다. */}
      <form action={handleSubmit}>
        <input type="email" name="email" autoComplete="off" /> <br />
        <input type="password" name="pw" /> <br />
        <button type="submit" disabled={isLoading}>로그인</button>
      </form>
    </>
  )
};

export default CustomUseActionState;