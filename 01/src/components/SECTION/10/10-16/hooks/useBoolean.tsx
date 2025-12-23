import { useState } from "react";

const useBoolean = (initialValue = false) => {
  // 상태
  const [value, setValue] = useState(initialValue);

  // 이벤트
  // bool 값을 고정으로 만들고 싶은 경우가 생긴다면 setTrue, setFalse도 만들어보자.
  const toggle = () => {
    setValue(value => !value);
  };

  return {
    value,
    toggle
  };
};

export default useBoolean;