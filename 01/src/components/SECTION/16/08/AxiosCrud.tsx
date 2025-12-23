import axios from "axios";

const AxiosCrud = () => {
  const axiosGet = async () => {
    // 기본 값은...
    //  - config, data, headers, request, status, statusText
    const { data, status } = await axios.get('http://localhost:3000/posts');

    // fetch는 response객체 받고 > json 함수로 JS에 사용할 수 있는 객체나 배열 형태로 바꿔 줄 필요가 있다.
    // axios는 그럴 필요가 없다
    console.log(data, status);
  };

  const axiosPost = async () => {
    // fetch에서는 body, header 막 넣었는데 여기선 자동으로 해준다.
    const { data } = await axios.post('http://localhost:3000/posts', {
      title: 'a axios data',
      view: 551
    });
    console.log(data);
  };

  const axiosPut = async () => {
    const { data } = await axios.put('http://localhost:3000/posts/101', {
      title: 'a axios modify data',
      view: 100
    });
    console.log(data);
  };

  const axiosPatch = async () => {
    const { data } = await axios.patch('http://localhost:3000/posts/102', {
      title: 'a axios modifyy data 2',
      view: 100
    });
    console.log(data);
  };

  const axiosDelete = async () => {
    const { status } = await axios.delete('http://localhost:3000/posts/103');
    console.log(status);
  };

  return (
    <>
      <button onClick={axiosGet}>GET</button>
      <button onClick={axiosPost}>POST</button>
      <button onClick={axiosPut}>PUT</button>
      <button onClick={axiosPatch}>PATCH</button>
      <button onClick={axiosDelete}>DELETE</button>
    </>
  );
};

export default AxiosCrud;