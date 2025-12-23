import { useId } from "react";

{/*
  같은 컴포넌트를 한번 더 사용하면 어느 글자를 클릭하던 첫번째 checkbox만 작동한다.
  이유야 당연히 렌더링 될 때 같은 ID를 렌더링 하기 때문이다.
  이 문제를 해결하기 위해 사용하는 방식이 useId이다.
  react18 에서 새로 추가되었다고 한다.
*/}

const CheckBox = () => {
  const uuid = useId(); // 이걸로 생성한 ID는 절대 중복되지 않는다.

  return (
    <>
      <div>
        <input type="checkbox" id={uuid} />
        <label htmlFor={uuid}>사과</label>
      </div>
    </>
  );
};

export default CheckBox;