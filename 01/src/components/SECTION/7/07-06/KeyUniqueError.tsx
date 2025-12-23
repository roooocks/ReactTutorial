import { useState } from "react";

const KeyUniqueError = () => {
  const [fruits, setFruits] = useState(['apple', 'banana', 'orange']);
  const handleAddFruit = () => {
    setFruits(['grape', ...fruits]);
  };

  // key 속성을 왜 고유하게 하는가?
  // 왜냐면 인덱스 자체는 고유한 값이 아니기 때문이다.
  //  - 예를 들어 추가할 값이 기존 배열의 앞에 추가된다면
  //  - 기존에 있던 배열 값들의 인덱스가 1씩 밀리게 된다.
  //  - 밀리게 되는 순간 그 인덱스는 고유하지 않게 되는 것이다.

  // 실제 아래 예제도 input에 텍스트를 넣고 버튼을 사용하면
  // 텍스트를 넣어놨던 input에 텍스트가 안들어가고 추가된 input에 텍스트가 들어가는걸 확인할 수 있다.

  // 해결을 위해선 index 값을 고유하게 인식할 수 있게 가공해야 한다.
  // 강의에서는 uuid라는 npm 패키지를 사용하지만, 이건 경우에 따라 직접 할 수 있으므로 고유해야 하는 이유를 잘 상기해두자.
  return (
    <>
      <p>Fruits Lists</p>
      <ul>
        {fruits.map((value, index) => (
          <li key={index}>
            <input type="text" placeholder={value} />
          </li>
        ))}
      </ul>
      <button onClick={handleAddFruit}>
        추가
      </button>
    </>
  );
};

export default KeyUniqueError;