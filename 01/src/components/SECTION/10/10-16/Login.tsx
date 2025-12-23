import React from "react";
import { validateEmail, validatePassword } from "./utils/validation";
import useInput from "./hooks/useInput";
import useBoolean from "./hooks/useBoolean";

const Login = () => {
  // 상태 관리
  const { value: email, handleValueChange: handleEmailChange, error: emailError } = useInput(
    localStorage.getItem("saveEmail") || "",
    validateEmail
  );
  const { value: password, handleValueChange: handlePasswordChange, error: passwordError } = useInput(
    "",
    validatePassword
  );
  const { value: rememberId, toggle: handleRememberId } = useBoolean(
    localStorage.getItem("saveRemember") === "true"
  );
  const { value: showPassword, toggle: handleShowPasswordClick } = useBoolean(false);

  // 이벤트
  const handleRememberIdCustom = () => {
    handleRememberId();

    if (rememberId) {
      localStorage.setItem("saveEmail", email);
      localStorage.setItem("saveRemember", "true");
    } else {
      localStorage.removeItem("saveEmail");
      localStorage.removeItem("saveRemember");
    }
  }

  // 전송
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (emailError) {
      alert(emailError);
      return;
    }

    if (passwordError) {
      alert(passwordError);
      return;
    }

    if (rememberId) {
      localStorage.setItem("saveEmail", email);
      localStorage.setItem("saveRemember", "true");
    } else {
      localStorage.removeItem("saveEmail");
      localStorage.removeItem("saveRemember");
    }

    console.log("로그인 성고오오옹");
    console.log({ email, password, rememberId });
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-[375px] rounded-lg bg-white border border-gray-300 py-10 px-6 text-gray-700">
        <h1 className="text-xl font-bold mb-2.5">로그인</h1>
        <p className="text-sm mb-5">계속하려면 세부 정보를 입력하세요.</p>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          {/* Email Input */}
          <div>
            <input
              type="email"
              className="input-field"
              placeholder="someone@example.com"
              onChange={handleEmailChange}
              value={email}
              required
            />
            {emailError &&
              <p className="mt-2 text-sm text-rose-500">
                이메일이 유효하지 않습니다.
              </p>
            }
          </div>

          {/* Password Input */}
          <div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="input-field"
                placeholder="Enter Password"
                onChange={handlePasswordChange}
                required
              />
              <button
                type="button"
                className="absolute top-1/2 right-3 w-6 -translate-y-1/2 cursor-pointer"
                onClick={handleShowPasswordClick}
              >
                {/* 비밀번호가 보일 땐 eyes.svg */}
                <img
                  src={showPassword ? "/10-16/eyes.svg" : "/10-16/eyes-closed.svg"}
                  alt="Toggle password visibility"
                />
              </button>
            </div>

            {passwordError &&
              <p className="mt-2 text-sm text-rose-500">
                비밀번호가 유효하지 않습니다.
              </p>
            }
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="chk"
              className="w-5 h-5 cursor-pointer appearance-none border border-gray-700 bg-white rounded-[5px] checked:bg-gray-700 checked:bg-[url('./10-16/check-icon.svg')] checked:bg-no-repeat checked:bg-center"
              checked={rememberId}
              onChange={handleRememberIdCustom}
            />
            <label
              htmlFor="chk"
              className="text-sm text-gray-700 cursor-pointer"
            >
              아이디 저장
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="h-[44px] text-sm w-full bg-gray-700 text-gray-100 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            로그인
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;