import { type Dispatch, type SetStateAction } from "react";

const SecondCount = ({
  count,
  setCount
}: {
  count: number;
  setCount: Dispatch<SetStateAction<number>>;
}) => {
  // 상태 독립성
  // console.log('Second Components');
  // const [count, setCount] = useState(0);

  return (
    <>
      <h1>SecondCount Component: {count}</h1>
      <button onClick={() => setCount((count) => count + 1)}>
        increment
      </button>
    </>
  );
};

export default SecondCount;