import { Form, useActionData } from "react-router-dom"

const Login = () => {
  const data = useActionData();

  return (
    <>
      {/* <form></form> */}
      {/* action을 통해서 적용된 라우터로 페이지 전환을 시켜준다. */}
      {/* 이때 기본 전송 방식이 get이다. 만약 action에 값이 없으면 자기 자신을 가리킨다. */}
      <Form method="post">
        <input type="email" name="email" autoComplete="off" /> <br />
        <input type="password" name="pw" /> <br />
        <button type="submit">
          전송
        </button>
      </Form>
      {data && data.message}
    </>
  );
};

export default Login;