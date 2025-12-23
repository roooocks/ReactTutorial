import { useState } from "react";

const LoginPanel = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 1번 방식
  // const handleLogin = () => {
  //   setIsLoggedIn(true);
  // };

  // const handleLogout = () => {
  //   setIsLoggedIn(false);
  // };

  return (
    <>
      {/* 1번 방식 */}
      {/* {
        isLoggedIn ? (
          <>
            <h1>환영합니다! 🎉</h1>
            <button onClick={handleLogout}>로그아웃</button>
          </>
        ) : (
          <>
            <h1>로그인이 필요합니다. 🔐</h1>
            <button onClick={handleLogin}>로그인</button>
          </>
        )
      } */}

      {/* 2번 방식 */}
      <h1>{isLoggedIn ? "환영합니다! 🎉" : "로그인이 필요합니다. 🔐"}</h1>
      <button onClick={() => setIsLoggedIn(isLoggedIn => !isLoggedIn)}>
        {isLoggedIn ? "로그아웃" : "로그인"}
      </button>
    </>
  );
};

export default LoginPanel;