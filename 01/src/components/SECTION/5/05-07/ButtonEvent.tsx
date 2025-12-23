const ButtonEvent = ({
  handleClick
}: {
  handleClick: (
    message: string,
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => void;
}) => {
  // App 컴포넌트에 있어야 할 내용
  // const handleClick = (
  //   message: string,
  //   event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  // ) => {
  //   // event.target은 타입 에러가 걸림
  //   // event.currentTarget.innerText = message;
  //   (event.target as HTMLButtonElement).innerHTML = message;
  // }

  return (
    <>
      <button onClick={(e) => handleClick("Hello", e)}>
        클릭
      </button>
    </>
  );
};

export default ButtonEvent;