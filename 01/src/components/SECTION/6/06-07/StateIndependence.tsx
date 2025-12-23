import { type Dispatch, type SetStateAction } from "react";

// 앱 컴포넌트 내용
// const [count, setCount] = useState(0);

// return (
//   <>
//     <StateIndependence count={count} setCount={setCount} />
//     <SecoundCount count={count} setCount={setCount} />
//   </>
// );

// 상태 독립성과 공통 상태(상태 끌어올리기)를 관리해보자
const StateIndependence = ({
  count,
  setCount
}: {
  count: number;
  setCount: Dispatch<SetStateAction<number>>;
}) => {
  // 상태 독립성
  // console.log('First Components');
  // const [count, setCount] = useState(0);

  return (
    <>
      <h1>FirstCount Component: {count}</h1>
      <button onClick={() => setCount((count) => count + 1)}>
        increment
      </button>
    </>
  );
};

export default StateIndependence;