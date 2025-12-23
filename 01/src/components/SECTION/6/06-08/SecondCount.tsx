const SecondCount = ({
  count,
  handleIncrement
}: {
  count: number;
  handleIncrement: () => void
}) => {
  return (
    <>
      <h1>SecondCount Component: {count}</h1>
      <button onClick={handleIncrement}>
        increment
      </button>
    </>
  );
};

export default SecondCount;