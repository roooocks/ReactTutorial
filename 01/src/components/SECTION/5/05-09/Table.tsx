const Table = () => {
  // 캡쳐링
  // 버블링과 정확히 반대 시점
  // 이건 지원을 안해줘서 쓰려면 의도적으로 코드를 짜야한다.
  //  - onClickCapture
  //  - 

  return (
    <>
      <table border={1} onClickCapture={() => console.log("table")}>
        <tbody onClickCapture={() => console.log("tbody")}>
          <tr onClickCapture={() => console.log("tr")}>
            <td onClickCapture={(event) => { event.stopPropagation(); console.log("td"); }}>Mike</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default Table;