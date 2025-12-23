const Button = ({ message, children }: {
  message: string;
  children: React.ReactNode
}) => {
  const handleClick = () => alert(message);

  // 첫번째는 비추(사실 나도 이건 싫음)
  // 두번째 세번째는 파라미터 쓰냐 안쓰냐로 갈리니 알아서 잘 써라
  return (
    <>
      {/* <button onClick={() => alert('click')}>
        클릭
      </button> */}
      <button onClick={handleClick}>
        {children}
      </button>
      {/* <button onClick={() => handleClick()}>
        클릭
      </button> */}
    </>
  );
};

export default Button;