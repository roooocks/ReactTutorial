import useInput from "../10-12/hooks/useInput";
import { validateEmail, validateName, validatePassword } from "./utils/validation";

const CustomValidation = () => {
  const { value: email, handleValueChange: handleEmailChange } = useInput("");
  const { value: password, handleValueChange: handlePasswordChange } = useInput("");
  const { value: name, handleValueChange: handleNameChange } = useInput("");

  // 1번 방법
  // const validateEmail = (email: string) => {
  //   if (!email) {
  //     return "이메일을 입력해주세요.";
  //   }

  //   if (!/^[a-zA-Z0-9._$+-]+@(gmail\.com|naver\.com)$/.test(email)) {
  //     return "이메일에는 gmail이나 naver만 사용할 수 있습니다.";
  //   }
  // };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 2번 방법
    // 이메일 검증
    const emailError = validateEmail(email);
    if (emailError) {
      alert(emailError);
      return;
    }

    // 비밀번호 검증
    const passwordError = validatePassword(password);
    if (passwordError) {
      alert(passwordError);
      return;
    }

    // 이름 검증
    const nameError = validateName(name);
    if (nameError) {
      alert(nameError);
      return;
    }

    console.log({ email, password, name });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={handleEmailChange}
          required
        />
        <br />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={handlePasswordChange}
          required
          minLength={4}
          maxLength={6}
        />
        <br />
        <input
          type="text"
          placeholder="name"
          value={name}
          onChange={handleNameChange}
          required
        />
        <br />
        <button type="submit">제출</button>
      </form>
    </>
  )
};

export default CustomValidation;