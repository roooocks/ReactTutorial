import { useParams } from "react-router-dom";

const Post = () => {
  // 동적 세그먼트를 가져올 때는 useParams를 사용하면 된다.
  const { id, test } = useParams();

  return (
    <>
      <h1>Post : {id} / {test}</h1>
    </>
  );
};

export default Post;