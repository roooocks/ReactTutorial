const Button = ({
  handleClick,
  message,
  children,
}: {
  handleClick: (message: string) => void;
  message: string;
  children: React.ReactNode;
}) => {
  // App 컴포넌트에서 사용
  // const handleClick = (message: string) => alert(message);

  return (
    <>
      <button onClick={() => handleClick(message)}>
        {children}
      </button>
    </>
  );
};

export default Button;