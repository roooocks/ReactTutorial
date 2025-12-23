const FetchCrud = () => {
  const fetchGet = async () => {
    const res = await fetch('http://localhost:3000/posts');
    const data = await res.json();
    console.log(data);
  };

  const fetchPost = async () => {
    const res = await fetch('http://localhost:3000/posts', {
      method: "POST",
      headers: {
        // 데이터 종류 명시
        "Content-type": "application/json"
      },
      body: JSON.stringify({
        title: "a new title",
        view: 155
      })
    });
    const data = await res.json();
    console.log(data);
  };

  // 내가 변경하고자 하는 데이터가 그 데이터를 구성하고 있는 필드 전체일 때 사용
  // 근데 Patch랑 큰 차이가 없다. 결국 수정한다는 본질은 같아서...
  const fetchPut = async () => {
    const res = await fetch('http://localhost:3000/posts/1', {
      method: "PUT",
      headers: {
        // 데이터 종류 명시
        "Content-type": "application/json"
      },
      body: JSON.stringify({
        title: "a modify title",
        view: 155
      })
    });
    const data = await res.json();
    console.log(data);
  };

  // 일부분의 데이터만 수정할 때 patch 사용
  const fetchPatch = async () => {
    const res = await fetch('http://localhost:3000/posts/1', {
      method: "PATCH",
      headers: {
        // 데이터 종류 명시
        "Content-type": "application/json"
      },
      body: JSON.stringify({
        title: "a patch title",
      })
    });
    const data = await res.json();
    console.log(data);
  };

  const fetchDelete = async () => {
    // 무엇을 삭제했는지 알려주진 않아서 그냥 선언만 해도 된다.
    await fetch('http://localhost:3000/posts/1', {
      method: "DELETE",
    });
  };

  return (
    <>
      <button onClick={fetchGet}>GET</button>
      <button onClick={fetchPost}>POST</button>
      <button onClick={fetchPut}>PUT</button>
      <button onClick={fetchPatch}>PATCH</button>
      <button onClick={fetchDelete}>DELETE</button>
    </>
  );
};

export default FetchCrud;