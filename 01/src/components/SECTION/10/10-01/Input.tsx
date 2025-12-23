import React, { useState } from "react";

const Input = () => {
  // 아래 2가지처럼 여러개를 만들어 쓸 수 있다.
  // const [input, setInput] = useState("");
  // const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setInput(e.target.value);
  // };

  // const [pw, setPw] = useState("");
  // const handlePwChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setPw(e.target.value);
  // };

  // 근데 input이 너무 많으면 그냥 하나로 통합시키는게 훨씬 편할 것이다.
  // 이때 중요한건 input의 name 속성의 값과 일치시켜야 한다.
  const [formState, setFormState] = useState({
    email: "",
    password: ""
  });

  const handleFormStateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState(formState => ({
      ...formState,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      <form>
        <h1>Input: {formState.email} / {formState.password}</h1>
        <input type="text" name="email" value={formState.email} onChange={handleFormStateChange} /> <br />
        <input type="password" name="password" value={formState.password} onChange={handleFormStateChange} />
      </form>
    </>
  );
};

export default Input;