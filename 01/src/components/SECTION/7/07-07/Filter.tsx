import { useState } from "react";

const Filter = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Apple", category: "Fruit" },
    { id: 2, name: "Carrot", category: "Vegetable" },
    { id: 3, name: "Banana", category: "Fruit" },
    { id: 4, name: "Tomato", category: "Vegetable" },
  ]);

  // 필터의 내용(조건)이 true인 값만 반환한다.
  // 아래 내용의 경우 비구조화 시켜서 더 단축도 가능하다.
  //  - items.filter(({ name }) => name === ...)
  // const filterItems = items.filter((item) =>
  //   item.category === 'Vegetable'
  // );

  // 잘만 활용하면 아래 내용처럼 값 제거도 가능하다.
  const handleDelete = (id: number) => {
    setItems(items => items.filter(item => item.id !== id));
  };

  return (
    <>
      <h1>items list</h1>
      <ul>
        {items
          .filter((item) => item.category === 'Vegetable')
          .map(item => (
            <li key={item.id}>
              {item.category} - {item.name}
              <button onClick={() => handleDelete(item.id)}>
                제거
              </button>
            </li>
          ))}
      </ul>
    </>
  );
};

export default Filter;