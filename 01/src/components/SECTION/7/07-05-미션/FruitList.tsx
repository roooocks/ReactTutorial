import { useState } from "react";

const FruitList = () => {
  const [items, setItems] = useState([
    '사과', '바나나', '오렌지'
  ]);
  const [addItem, setAddItem] = useState(false);
  // const isGrapeAdded = items.includes('포도'); // 값 감지

  const handleAddItem = (name: string) => {
    // setItems([...items, name]);
    setItems((items) => [...items, name])

    setAddItem(true);
  };

  return (
    <>
      <ul>
        {items.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
      {/* {!addItem &&
        <button onClick={() => handleAddItem('포도')}>
          과일 추가
        </button>
      } */}
      <button onClick={() => handleAddItem('포도')} disabled={addItem}>
        과일 추가
      </button>
    </>
  );
};

export default FruitList;