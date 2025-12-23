const EventBlock = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  // 이벤트 실행이 싫다면 preventDefault()를 쓰자
  return (
    <>
      <form onSubmit={handleSubmit}>
        <a href="https://ko.wikipedia.org"
          onClick={(event) => event.preventDefault()}>
          위키피디아
        </a>

        <button type="submit">
          전송
        </button>
      </form>
    </>
  );
};

export default EventBlock;