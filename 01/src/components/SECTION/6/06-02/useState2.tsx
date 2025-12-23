import { useState } from "react";

// App 컴포넌트에서 사용하기
const useState1 = () => {
  // 제네릭 없어도 타입 추론이 된다.
  // 안되는 경우는 2개 이상의 타입을 쓰는 경우! 그럴때는 <type1 | type2>같은 유니온을 써주자
  const [numberToString, setNumberToString] = useState<number | string>(0);
  const [isShow, setIsShow] = useState<boolean>(true);

  const handleSetToTen = () => {
    setNumberToString("10");
    setIsShow(false);
  };

  return (
    <>
      <h1>state: {numberToString}</h1>
      <h1>show: {isShow.toString()}</h1>
      <button onClick={handleSetToTen}>Set To 10</button>
    </>
  );
};

export default useState1;