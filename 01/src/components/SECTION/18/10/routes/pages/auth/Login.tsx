import { Form, useActionData, useNavigate } from "react-router-dom"

const Login = () => {
  const data = useActionData();
  const navigate = useNavigate();

  return (
    <>
      <Form method="post">
        <input type="email" name="email" autoComplete="off" /> <br />
        <input type="password" name="pw" /> <br />
        <button type="submit">
          전송
        </button>
      </Form>
      {data && data.message}
      <button onClick={() => navigate('/')}>
        메인으로이동
      </button>
    </>
  );
};

export default Login;