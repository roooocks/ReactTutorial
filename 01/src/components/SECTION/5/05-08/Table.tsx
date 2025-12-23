const Table = () => {
  // 버블링
  // WPF 했을 때 한거다! 요소 하나를 클릭했을 때 그 바깥 요소들이 전부 한번씩 호출되는 것이 버블링이다.

  return (
    <>
      <table border={1} onClick={() => console.log("table")}>
        <tbody onClick={() => console.log("tbody")}>
          <tr onClick={() => console.log("tr")}>
            <td onClick={(event) => { event.stopPropagation(); console.log("td"); }}>Mike</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default Table;