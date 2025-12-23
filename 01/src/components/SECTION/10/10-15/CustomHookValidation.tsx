import useInput from "../10-15/hooks/useInput";
import { validateEmail, validateName, validatePassword } from "../10-15/utils/validation";

const CustomHookValidation = () => {
  const { value: email, handleValueChange: handleEmailChange, error: emailError } = useInput("", validateEmail);
  const { value: password, handleValueChange: handlePasswordChange, error: passwordError } = useInput("", validatePassword);
  const { value: name, handleValueChange: handleNameChange, error: nameError } = useInput("", validateName);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 이메일 검증
    if (emailError) {
      alert(emailError);
      return;
    }

    // 비밀번호 검증
    if (passwordError) {
      alert(passwordError);
      return;
    }

    // 이름 검증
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
  );
};

export default CustomHookValidation;