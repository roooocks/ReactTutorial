// 앱 컴포넌트에 작성하기
// const [isLogin, setIsLogin] = useState(false);

// const handleLogin = () => {
//   setIsLogin(true);
// };

// const handleLogout = () => {
//   setIsLogin(false);
// };

// return (
//   <>
//     <LoginStatus
//       isLogin={isLogin}
//       handleLogin={handleLogin}
//       handleLogout={handleLogout}
//     />
//   </>
// );

const LoginStatus = ({
  isLogin,
  handleLogin,
  handleLogout
}: {
  isLogin: boolean;
  handleLogin: () => void;
  handleLogout: () => void;
}) => {
  if (isLogin) {
    return (
      <>
        <h1>환영합니다, 사용자!</h1>
        <button onClick={handleLogout}>
          로그아웃
        </button>
      </>
    );
  } else {
    return (
      <>
        <h1>로그인이 필요합니다.</h1>
        <button onClick={handleLogin}>
          로그인
        </button>
      </>
    );
  }
};

export default LoginStatus;