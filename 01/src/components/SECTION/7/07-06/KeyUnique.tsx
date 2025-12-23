import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

const KeyUnique = () => {
  const items = ['apple', 'banana', 'orange'];
  const [fruits, setFruits] = useState(() => items.map(item => ({
    id: uuidv4(),
    value: item
  })));
  const handleAddFruit = () => {
    setFruits([{ id: uuidv4(), value: 'grape' }, ...fruits]);
  };

  return (
    <>
      <p>Fruits Lists</p>
      <ul>
        {/* 사실 key 속성 범위는 아래처럼 자기자신의 반복 렌더링을 하는 구간에서만 유효하다. */}
        {/* 당연하겠지만 중복은 안된다! */}
        {fruits.map((fruit) => (
          <li key={fruit.id}>
            <input type="text" placeholder={fruit.value} />
          </li>
        ))}
      </ul>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>
            <input type="text" placeholder={fruit.value} />
          </li>
        ))}
      </ul>
      <button onClick={handleAddFruit}>
        추가
      </button>
    </>
  );
};

export default KeyUnique;