import { useParams } from "react-router-dom";

const Post = () => {
  const { "*": splat } = useParams();
  console.log(splat);

  return (
    <>
      <h1>Post</h1>
    </>
  );
};

export default Post;