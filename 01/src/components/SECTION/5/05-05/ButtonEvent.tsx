const ButtonEvent = () => {
  // 이 파트가 좀 중요하다.
  // - 단순히 event만 파라미터로 있는다면 암묵적으로 이동이 되는데
  // - 만약 다른 파라미터가 있을 경우 event에서 사용하는 객체는 리액트에서 사용하는 객체가 아니게 된다는 것이다.
  // - 그럴 경우 아래와 같이 사용해주면 다시 리액트에서 사용하는 객체로 사용이 가능하다.
  const handleClick = (
    message: string,
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    console.log(message);
    console.log(event);
  };

  const handleClick2 = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    console.log("handleClick2");
    console.log(event);
  }

  return (
    <>
      <button onClick={(event) => handleClick("click!", event)}>
        클릭
      </button>

      <button onClick={handleClick2}>
        클릭2
      </button>
    </>
  );
};

export default ButtonEvent;