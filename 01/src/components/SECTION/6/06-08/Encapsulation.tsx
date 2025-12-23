// 앱 컴포넌트에서 사용
// const [count, setCount] = useState(0);

// // 특정 함수 내부에 상태 업데이트 로직을 구현하는 것 => 캡슐화
// const handleIncrement = () => {
//   setCount(count => count + 1);
// };

// return (
//   <>
//     <Encapsulation count={count} handleIncrement={handleIncrement} />
//     <SecoundCount count={count} handleIncrement={handleIncrement} />
//   </>
// );

// 상태 끌어올리기의 단점 개선 => 캡슐화
const Encapsulation = ({
  count,
  handleIncrement
}: {
  count: number;
  handleIncrement: () => void
}) => {


  return (
    <>
      <h1>FirstCount Component: {count}</h1>

      {/* 자식 컴포넌트는 함수 내용을 모르고 수정도 안된다. */}
      <button onClick={handleIncrement}>
        increment
      </button>
    </>
  );
};

export default Encapsulation;